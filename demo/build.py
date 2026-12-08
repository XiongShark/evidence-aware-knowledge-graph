"""Build the browser data, graph download and offline query results."""

import argparse
import json
from pathlib import Path

from pyshacl import validate
from rdflib import Graph, Literal, Namespace, RDF, RDFS, URIRef

HERE = Path(__file__).resolve().parent
OUT = HERE.parent / "docs" / "data"
KG = Namespace("https://example.org/curriculum-workforce/")
STATUSES = {"covered": "supported", "partial": "partial", "related": "related"}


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


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--check", action="store_true")
    args = parser.parse_args()
    sample = json.loads((HERE / "sample.json").read_text())
    graph, expected_gaps, expected_paths = make_graph(sample)
    sample["terminal"] = compile_terminal(graph, expected_gaps, expected_paths)
    script = "globalThis.courseAtlas = " + json.dumps(sample, ensure_ascii=False, indent=2) + ";\n"
    if args.check:
        assert (OUT / "atlas.js").read_text() == script
        assert Graph().parse(OUT / "graph.ttl", format="turtle").isomorphic(graph)
    else:
        (OUT / "atlas.js").write_text(script)
        (OUT / "graph.ttl").write_text(graph.serialize(format="turtle").rstrip() + "\n")
    print(f"Validated {expected_paths} supported evidence paths, {len(expected_gaps)} gaps and SHACL failure cases.")


if __name__ == "__main__":
    main()
