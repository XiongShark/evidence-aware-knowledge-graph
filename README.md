# 选课？选岗？ · 课岗图谱

[体验星光潮汐版](https://xiongshark.github.io/evidence-aware-knowledge-graph/) · [下载示例图谱](docs/data/graph.ttl) · [查看上一版](https://github.com/XiongShark/evidence-aware-knowledge-graph/tree/1b82cc5fe1dd3249b9dd5ca4dff18bcd7b9970c7)

一个基于知识图谱的课程与岗位匹配工具。你可以从目标岗位反推该学什么课，也可以从学过的课程探索适合尝试的岗位。对照课程大纲和岗位要求，就能看清课程覆盖了哪些能力，下一步还需要补什么。

**课程教了什么、学到哪一步，和岗位实际要求做什么，中间有一段信息差。** 课程说明常用知识主题和学习目标，招聘信息则描述任务、工作情境与经验要求。只看词语相似或二元连线，很难决定该补哪门课，也很难判断哪项能力还要找作品或实务经验来验证。

我们把每条对标判断拆成**课程支持到哪、还缺什么能力、证据从哪来**。比如网站工程课程涉及按项目需求选择建站方案和工具，完整的全栈开发和交付仍需项目练习。网页用 8 门课程和 3 个岗位展示这种对照方式。

## 怎么探索

- **选课？** 选一个感兴趣的岗位，按需求覆盖率看推荐课程。
- **选岗？** 加入学过或感兴趣的课程，查看根据课程组合实时排序的岗位。

两个入口各有一段证据短片。进入匹配后，点「看匹配依据」对照课程大纲与岗位 JD，查看覆盖范围和补强建议。同一岗位需求的重复覆盖只计一次。

页面默认尝试播放环境音乐。浏览器要求先有交互时，点击页面或按键即可启动。右上角音符可切换播放和静音，浏览器会记住静音选择。

## 证据怎么影响判断

- **先区分主题与能力。** “介绍营销指标”提供主题信息。考核中的“独立计算、比较并说明结果”给出了可检查的任务和范围。
- **用可观察动作标注深度。** 规则采用 L1 了解、L2 理解、L3 应用、L4 分析与评价、L5 设计与创造。五档各有对应的课程片段。岗位对标另以覆盖、部分覆盖和主题相关表示关系。个人能力仍需核验实际表现。
- **保留两侧原文依据。** 判断关联课程和岗位的出处。同一岗位要求的不同侧面各自评估，汇总时使用原始要求标识去重。

| 阶段 | 数据方法的变化 |
| --- | --- |
| V1–V3 | 从句式规则试验转到逐句标注，区分主题与能力表述。 |
| V4–V5 | 为课程、证据片段与事实分配稳定编号，保存人工修订记录。 |
| V6–V7 | 补入学习成果、每周主题与考核任务，逐步细化等级依据。 |
| V8 | 扩展到更多课程，记录自动抽取结果的复核状态。 |

## 技术实现

课程与岗位维护独立的 **SKOS** 能力词表，通过带复核状态的映射对齐。**RDF** 将断言、支持判断和证据建成可引用的资源，**OWL** 表达分类及关系。**SHACL** 检查判断的必填字段和证据引用，**SPARQL** 支持双向追溯以及按原始要求去重统计。

完整项目的候选图谱覆盖 **33 门课程、100 个岗位实例**。按既定策略，百岗候选图的结构校验结果为 0 条违规、1,714 条警告。另在历史五岗基线上验证 18 个注入故障及恢复。项目实验和网页匿名样例使用不同的数据范围。结构校验通过也仍需结合来源复核判断内容。

- [查看 SHACL 规则](demo/shapes.ttl)，每条判断须有证据和边界说明。
- [查询课程和岗位的两侧证据](demo/queries/evidence.rq)。
- [查询部分支持及缺口](demo/queries/partial-gaps.rq)。

## 在本地运行

直接打开 `docs/index.html` 可以离线体验。重新生成示例数据时使用以下命令。

```sh
python3 -m venv .venv
. .venv/bin/activate
python -m pip install -r demo/requirements.txt
python demo/build.py
python demo/build.py --check
```

修改样例时编辑 `demo/sample.json`。网页数据与下载的 Turtle 来自同一份示例，构建同时验证 SPARQL 结果，以及 SHACL 对缺失证据和边界的校验。下载的图谱使用示例课程编号。

## English abstract

We built an evidence-aware knowledge graph that helps users choose courses for a target role or explore roles based on the courses they have taken. The public explorer covers eight courses and three roles. Each match links course evidence to job requirements and shows what still needs practice. The same sample generates the explorer data, the downloadable RDF, and the SPARQL and SHACL examples.
