# 选课？选岗？ · 课岗图谱

[中文演示](https://xiongshark.github.io/evidence-aware-knowledge-graph/) · [English demo](https://xiongshark.github.io/evidence-aware-knowledge-graph/en.html) · [下载示例图谱](docs/data/graph.ttl)

有了目标岗位，该先选哪门课？学过几门课，可以尝试哪些岗位？我们用知识图谱把课程大纲和招聘要求逐项对照，记录每条判断的原文和适用范围。

## 先看一个例子

打开演示，点「选课？」→「进入匹配」，选择「AI 全栈开发工程师」。排在首位的课程覆盖了页面上 7 项岗位需求中的 2 项，所以显示 29%。点「看匹配依据」可以回看原文。例如大纲要求学生按项目需求选择建站工具，岗位还要求用指定的前后端技术栈开发与维护应用。

也可以从「选岗？」进入，加入几门课，看岗位排序如何变化。同一项需求被多门课覆盖时只计一次。

## 课程证据怎么判

课程简介常写「介绍营销指标」之类的主题，单凭这句话很难知道学生要做到哪一步。我们补看了学习成果、每周主题和考核任务，再依据可观察的动作判级。例如考核要求学生独立计算指标、比较结果并解释原因，就能给「分析与评价」提供具体依据。

分级采用 L1 了解、L2 理解、L3 应用、L4 分析与评价、L5 设计与创造。对照岗位时，再看课程证据能覆盖哪些具体要求，记录为覆盖、部分覆盖或主题相关。

| 阶段 | 数据方法的变化 |
| --- | --- |
| V1–V3 | 从句式规则试验转到逐句标注，区分主题与能力表述。 |
| V4–V5 | 为课程、证据片段与事实分配稳定编号，保存人工修订记录。 |
| V6–V7 | 补入学习成果、每周主题与考核任务，逐步细化等级依据。 |
| V8 | 扩展到更多课程，记录自动抽取结果的复核状态。 |

## 技术实现

课程和岗位各有一套 SKOS 词表，映射记录保留复核状态。我们用 RDF 记录判断和出处，用 OWL 定义类别和关系。SHACL 检查判断是否具备证据和边界说明，SPARQL 可从任一侧查回判断和原文。

网页展示 8 门课程和 3 个岗位。完整项目的候选图谱有 33 门课程和 100 个岗位实例，结构校验报告为 0 条违规、1,714 条警告。我们也在早期五岗图谱上注入 18 个故障，验证检测及恢复流程。

- [查看 SHACL 规则](demo/shapes.ttl)，每条判断须有证据和边界说明。
- [查询课程和岗位的两侧证据](demo/queries/evidence.rq)。
- [查询部分支持及缺口](demo/queries/partial-gaps.rq)。

## 在本地运行

直接打开 `docs/index.html` 或 `docs/en.html` 可以离线体验。课程和岗位样例存于 `demo/sample.json`，英文译文存于 `demo/en.json`。修改后，运行以下命令重新生成两种语言的网页数据和 Turtle，并核对查询和校验结果。下载的图谱使用示例课程编号。

```sh
python3 -m venv .venv
. .venv/bin/activate
python -m pip install -r demo/requirements.txt
python demo/build.py
python demo/build.py --check
```

## English abstract

The explorer links course outcomes and assessment evidence to specific job requirements. Users can look up courses for a target role or compare roles based on a set of courses. The demo covers eight courses and three roles, with excerpts on both sides of each match. The same sample supplies the downloadable RDF and the SPARQL and SHACL examples.
