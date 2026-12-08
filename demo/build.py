"""Build the bilingual pages, browser data, graph downloads and offline query results."""

import argparse
import json
import re
from hashlib import sha256
from pathlib import Path

from pyshacl import validate
from rdflib import Graph, Literal, Namespace, RDF, RDFS, URIRef

HERE = Path(__file__).resolve().parent
DOCS = HERE.parent / "docs"
OUT = DOCS / "data"
KG = Namespace("https://example.org/curriculum-workforce/")
STATUSES = {"covered": "supported", "partial": "partial", "related": "related"}
HAN = re.compile(r"[\u3400-\u9fff]")
ASSET_LINK = re.compile(r'(styles\.css|data/atlas(?:\.en)?\.js|sound\.js|tide\.js|app\.js|share(?:\.en)?\.png)(?:\?v=[a-f0-9]+)?(?=")')


def record(graph, subject, kind, label, **fields):
    graph.add((subject, RDF.type, KG[kind]))
    graph.add((subject, RDFS.label, Literal(label)))
    for field, value in fields.items():
        graph.add((subject, KG[field], value if isinstance(value, URIRef) else Literal(value)))


def make_graph(sample):
    graph = Graph(bind_namespaces="none")
    graph.bind("kg", KG)
    graph.bind("rdfs", RDFS)
    courses = {course["id"]: KG[f"course/{index}"] for index, course in enumerate(sample["courses"], 1)}
    assert len(courses) == len(sample["courses"])
    assert len(sample["levels"]) == 5
    for index, course in enumerate(sample["courses"], 1):
        record(graph, courses[course["id"]], "Course", f"Course {index}")
    sources = sample["sources"]
    for key, source in sources.items():
        assert source["focus"] and source["focus"] in source["quote"], key
        evidence = KG[f"evidence/{key}"]
        record(graph, evidence, "Evidence", source["origin"],
               sourceType=source["origin"], text=source["quote"], course=courses[source["course"]])
        if source["level"] is not None:
            assert 1 <= source["level"] <= 5
            graph.add((evidence, KG.level, Literal(source["level"])))
    for index, level in enumerate(sample["levels"], 1):
        source = sources[level["reference"]]
        assert source["level"] == index, level["reference"]
        assert level.get("focus", source["focus"]) in source["quote"], level["reference"]
        record(graph, KG[f"level/{index}"], "TaskLevel", level["name"], level=index,
               evidence=KG[f"evidence/{level['reference']}"], action=level["action"])
    expected_gaps = set()
    expected_paths = 0
    assert len({role["id"] for role in sample["roles"]}) == len(sample["roles"])
    for role in sample["roles"]:
        job = KG[f"role/{role['id']}"]
        record(graph, job, "Role", role["name"])
        assert len({req["id"] for req in role["requirements"]}) == len(role["requirements"])
        for req in role["requirements"]:
            prefix = f"{role['id']}/{req['id']}"
            requirement = KG[f"requirement/{prefix}"]
            record(graph, requirement, "Requirement", req["title"], role=job, quote=req["quote"])
            assert req["parts"]
            for index, part in enumerate(req["parts"], 1):
                assert part["focus"] in req["quote"], (prefix, part["focus"])
                task = KG[f"task/{prefix}/{index}"]
                record(graph, task, "Task", part["label"], practice=part["gap"])
                graph.add((requirement, KG.part, task))
                if not any(link["kind"] == "covered" for link in part["links"]):
                    expected_gaps.add((role["name"], part["label"], part["gap"]))
                for link in part["links"]:
                    key = link["reference"]
                    expected_paths += link["kind"] == "covered"
                    record(graph, KG[f"assessment/{prefix}/{index}/{key}"], "Assessment", part["label"],
                           evidence=KG[f"evidence/{key}"], task=task, requirement=requirement,
                           course=courses[sources[key]["course"]], status=STATUSES[link["kind"]],
                           supportedScope=link["note"], limitation=part["gap"])
    return graph, expected_gaps, expected_paths


def compile_terminal(graph, expected_gaps, expected_paths):
    shapes_file = HERE / "shapes.ttl"
    shapes = Graph().parse(shapes_file, format="turtle")
    conforms, _, report = validate(graph, shacl_graph=shapes)
    if not conforms:
        raise ValueError(report)
    examples = {}
    for filename, key in (("partial-gaps.rq", "gaps"), ("evidence.rq", "evidence")):
        code = (HERE / "queries" / filename).read_text().strip()
        result = graph.query(code)
        rows = [[str(value) for value in row] for row in result]
        if key == "gaps":
            assert {tuple(row) for row in rows} == expected_gaps
        else:
            assert len(rows) == expected_paths
        examples[key] = {"code": code, "columns": [str(v) for v in result.vars], "rows": rows}
    examples["shacl"] = {
        "code": shapes_file.read_text().strip(),
        "columns": ["conforms", "assessments"],
        "rows": [[conforms, len(set(graph.subjects(RDF.type, KG.Assessment)))]],
    }
    assessment = next(graph.subjects(RDF.type, KG.Assessment))
    for predicate in (KG.evidence, KG.limitation):
        removed = list(graph.triples((assessment, predicate, None)))
        for triple in removed:
            graph.remove(triple)
        conforms, _, _ = validate(graph, shacl_graph=shapes)
        assert not conforms, f"Missing {predicate} must fail validation"
        for triple in removed:
            graph.add(triple)
    return examples


def translate_sample(value, translations):
    if isinstance(value, dict):
        return {key: translate_sample(item, translations) for key, item in value.items()}
    if isinstance(value, list):
        return [translate_sample(item, translations) for item in value]
    if isinstance(value, str) and HAN.search(value):
        return translations[value]
    return value


def translate_page(page, translations):
    phrases = sorted(translations, key=len, reverse=True)
    matcher = re.compile("|".join(re.escape(phrase) for phrase in phrases))
    page = matcher.sub(lambda match: translations[match.group()], page)
    if HAN.search(page):
        raise ValueError(f"Missing English page text: {HAN.search(page).group()}")
    return (page.replace('<html lang="zh-CN">', '<html lang="en-AU">')
            .replace('property="og:locale" content="zh_CN"', 'property="og:locale" content="en_AU"')
            .replace('rel="canonical" href="https://xiongshark.github.io/evidence-aware-knowledge-graph/"',
                     'rel="canonical" href="https://xiongshark.github.io/evidence-aware-knowledge-graph/en.html"')
            .replace('property="og:url" content="https://xiongshark.github.io/evidence-aware-knowledge-graph/"',
                     'property="og:url" content="https://xiongshark.github.io/evidence-aware-knowledge-graph/en.html"')
            .replace('href="en.html" lang="en-AU" hreflang="en-AU">English',
                     'href="index.html" lang="zh-CN" hreflang="zh-CN">中文')
            .replace("data/atlas.js", "data/atlas.en.js")
            .replace("data/graph.ttl", "data/graph.en.ttl")
            .replace("/share.png", "/share.en.png"))


def version_assets(page, scripts):
    def version(match):
        path = match[1]
        payload = scripts[path].encode() if path in scripts else (DOCS / path).read_bytes()
        return f"{path}?v={sha256(payload).hexdigest()[:12]}"
    return ASSET_LINK.sub(version, page)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--check", action="store_true")
    args = parser.parse_args()
    sample = json.loads((HERE / "sample.json").read_text())
    translations = json.loads((HERE / "en.json").read_text())
    english = translate_sample(sample, translations["sample"])
    scripts = {}
    for suffix, locale_sample in (("", sample), (".en", english)):
        graph, expected_gaps, expected_paths = make_graph(locale_sample)
        locale_sample["terminal"] = compile_terminal(graph, expected_gaps, expected_paths)
        script = "globalThis.courseAtlas = " + json.dumps(locale_sample, ensure_ascii=False, indent=2) + ";\n"
        scripts[f"data/atlas{suffix}.js"] = script
        atlas_file = OUT / f"atlas{suffix}.js"
        graph_file = OUT / f"graph{suffix}.ttl"
        if args.check:
            assert atlas_file.read_text() == script, atlas_file.name
            assert Graph().parse(graph_file, format="turtle").isomorphic(graph), graph_file.name
        else:
            atlas_file.write_text(script)
            graph_file.write_text(graph.serialize(format="turtle").rstrip() + "\n")
        print(f"{suffix or '.zh'}: validated {expected_paths} evidence paths, {len(expected_gaps)} gaps and SHACL failure cases.")

    source_page = (DOCS / "index.html").read_text()
    for filename, page in (("index.html", source_page), ("en.html", translate_page(source_page, translations["page"]))):
        target = DOCS / filename
        markup = version_assets(page, scripts)
        if args.check:
            assert target.read_text() == markup, target.name
        elif not target.exists() or target.read_text() != markup:
            target.write_text(markup)


if __name__ == "__main__":
    main()
