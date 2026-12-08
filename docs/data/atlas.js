globalThis.courseAtlas = {
  "courses": [
    {
      "id": "marketing",
      "code": "ECOM6014",
      "name": "E-marketing",
      "label": "电子营销",
      "what": "用互动营销策略与指标评估活动。"
    },
    {
      "id": "strategy",
      "code": "ECOM7121",
      "name": "Dynamic digital capabilities",
      "label": "动态数字能力",
      "what": "把社交与移动媒体策略用到不同工作场景。"
    },
    {
      "id": "analytics",
      "code": "ICOM6044",
      "name": "Data science for business",
      "label": "商业数据科学",
      "what": "用数据分析处理商业问题，评价不同方法。"
    },
    {
      "id": "web",
      "code": "ICOM6034",
      "name": "Website engineering",
      "label": "网站工程",
      "what": "按项目需求选择建站方案与工具。"
    },
    {
      "id": "commerce",
      "code": "ECOM6013",
      "name": "E-commerce technologies",
      "label": "电子商务技术",
      "what": "了解电子商务技术与网页设计的基础。"
    },
    {
      "id": "graphs",
      "code": "ICOM7128",
      "name": "Knowledge graphs",
      "label": "知识图谱",
      "what": "在实际场景中设计、建模与评价知识图谱。"
    },
    {
      "id": "machine-learning",
      "code": "ECOM7126",
      "name": "Machine learning for business and e-commerce",
      "label": "商业与电商机器学习",
      "what": "在商业场景使用机器学习工具。"
    },
    {
      "id": "transformation",
      "code": "ECOM7127",
      "name": "Digital transformation: strategy and people",
      "label": "数字化转型",
      "what": "理解战略、技术与流程如何影响数字化转型。"
    }
  ],
  "sources": {
    "metrics": {
      "course": "marketing",
      "origin": "每周主题",
      "quote": "3. Metrics for Interactive Marketing",
      "focus": "Metrics for Interactive Marketing",
      "level": null
    },
    "media": {
      "course": "strategy",
      "origin": "学习成果 · CLO3",
      "quote": "CLO3. Analyze and use social and mobile media strategies in light of their adaptability to specific workplace contexts",
      "focus": "Analyze and use social and mobile media strategies",
      "level": 3
    },
    "mining": {
      "course": "analytics",
      "origin": "学习成果 · CLO3",
      "quote": "CLO3. Apply and interpret data analytic approaches to solve business problems, and assess the strengths and weaknesses of these data analytic approaches",
      "focus": "Apply and interpret data analytic approaches to solve business problems",
      "level": 4
    },
    "viz": {
      "course": "analytics",
      "origin": "每周主题",
      "quote": "2. Exploring and Visualizing Data",
      "focus": "Visualizing Data",
      "level": null
    },
    "web-tools": {
      "course": "web",
      "origin": "学习成果 · CLO2",
      "quote": "CLO2. Be able to identify appropriate approaches and tools for building websites based on project needs.",
      "focus": "identify appropriate approaches and tools for building websites",
      "level": 5
    },
    "web-cloud": {
      "course": "web",
      "origin": "学习成果 · CLO3",
      "quote": "CLO3. Know how to simplify website implementations by using library frameworks and cloud services, and how to optimize the performance and popularity of websites.",
      "focus": "library frameworks and cloud services",
      "level": 4
    },
    "web-standards": {
      "course": "web",
      "origin": "每周主题",
      "quote": "1. Enabling standards and technologies - part 1 (HTML, CSS, and JavaScript)",
      "focus": "HTML, CSS, and JavaScript",
      "level": null
    },
    "web-intro": {
      "course": "commerce",
      "origin": "每周主题",
      "quote": "Web Design, Implementation and Testing",
      "focus": "Web Design, Implementation and Testing",
      "level": 1
    },
    "business-model": {
      "course": "strategy",
      "origin": "学习成果 · CLO2",
      "quote": "CLO2. Learn web business model analysis - how to map, create and analyze profitability",
      "focus": "map, create and analyze profitability",
      "level": 5
    },
    "marketing-plan": {
      "course": "marketing",
      "origin": "学习成果 · CLO1",
      "quote": "CLO1. Understand the key components of an interactive marketing strategy: identification, differentiation, interaction, and customization",
      "focus": "interactive marketing strategy",
      "level": 2
    },
    "graph-llm": {
      "course": "graphs",
      "origin": "课程描述",
      "quote": "graph querying, large language models in graphs, and graph conformance rules",
      "focus": "large language models in graphs",
      "level": 2
    },
    "graph-design": {
      "course": "graphs",
      "origin": "学习成果 · CLO2",
      "quote": "CLO2. Skills - design, model, analyse and evaluate knowledge graphs in different application domains and real-world scenarios.",
      "focus": "design, model",
      "level": 5
    },
    "ml-libraries": {
      "course": "machine-learning",
      "origin": "学习成果 · CLO3",
      "quote": "Learn how to use the commonly available libraries, packages and tools for ML available",
      "focus": "use the commonly available libraries, packages and tools for ML",
      "level": 3
    },
    "transform-teams": {
      "course": "transformation",
      "origin": "学习成果 · CLO5",
      "quote": "CLO5. Be able to work in teams effectively",
      "focus": "work in teams effectively",
      "level": 1
    }
  },
  "roles": [
    {
      "id": "digital",
      "name": "数字营销专员",
      "en": "Digital Marketing Officer / Assistant Manager",
      "what": "用数据评估活动效果，经营社媒渠道。",
      "requirements": [
        {
          "id": "campaign",
          "title": "评估与优化活动",
          "quote": "Identify, evaluate, and take actions to improve campaigns' effectiveness",
          "parts": [
            {
              "label": "用营销指标评估活动",
              "focus": "evaluate",
              "gap": "练习选择营销指标，并写一份活动效果评估。",
              "links": [
                {
                  "reference": "metrics",
                  "kind": "covered",
                  "note": "课程覆盖用于评估活动表现的营销指标。"
                }
              ]
            },
            {
              "label": "实施优化并验证结果",
              "focus": "take actions to improve",
              "gap": "做一次小型 A/B 测试，记录调整前后的效果。",
              "links": [
                {
                  "reference": "metrics",
                  "kind": "partial",
                  "note": "指标能帮助判断优化方向，课程原文未展示实验或调整的实施。"
                }
              ]
            }
          ]
        },
        {
          "id": "social",
          "title": "运营社媒账号",
          "quote": "Manage social media (WeChat, Xiaohongshu, Douyin, Facebook, Instagram), set & monitor conversion tracking, and update the company website",
          "parts": [
            {
              "label": "分析并应用社媒策略",
              "focus": "Manage social media",
              "gap": "选一个平台和业务场景，写出内容策略与指标。",
              "links": [
                {
                  "reference": "media",
                  "kind": "covered",
                  "note": "课程要求按工作情境分析并应用社交与移动媒体策略。"
                }
              ]
            },
            {
              "label": "实操品牌账号",
              "focus": "WeChat, Xiaohongshu, Douyin, Facebook, Instagram",
              "gap": "运营一个真实或练习账号，记录排期、发布与复盘。",
              "links": [
                {
                  "reference": "media",
                  "kind": "partial",
                  "note": "学过社媒策略，指定平台的持续账号运营仍需实操。"
                }
              ]
            }
          ]
        },
        {
          "id": "tracking",
          "title": "配置转化追踪",
          "quote": "Manage social media (WeChat, Xiaohongshu, Douyin, Facebook, Instagram), set & monitor conversion tracking, and update the company website",
          "parts": [
            {
              "label": "配置并监测追踪",
              "focus": "set & monitor conversion tracking",
              "gap": "在测试页面配置转化事件，再检查漏斗是否正确记录。",
              "links": [
                {
                  "reference": "metrics",
                  "kind": "partial",
                  "note": "营销指标提供衡量思路，埋点配置与监测需要另做练习。"
                }
              ]
            }
          ]
        },
        {
          "id": "site-content",
          "title": "更新公司网站",
          "quote": "Manage social media (WeChat, Xiaohongshu, Douyin, Facebook, Instagram), set & monitor conversion tracking, and update the company website",
          "parts": [
            {
              "label": "更新并发布网站内容",
              "focus": "update the company website",
              "gap": "用 CMS 更新一页内容，检查预览并练习发布。",
              "links": [
                {
                  "reference": "web-intro",
                  "kind": "related",
                  "note": "大纲列出网页设计、实现和测试，具体 CMS 更新还需动手。"
                },
                {
                  "reference": "web-tools",
                  "kind": "related",
                  "note": "课程关注建站方法与工具选择，网站日常发布是另一项工作。"
                }
              ]
            }
          ]
        },
        {
          "id": "research",
          "title": "市场调研与分析",
          "quote": "Conduct market research with analysis reports",
          "parts": [
            {
              "label": "收集市场信息",
              "focus": "Conduct market research",
              "gap": "选一个产品，按统一口径收集竞品价格、定位和渠道。",
              "links": []
            },
            {
              "label": "分析数据并解释结果",
              "focus": "analysis reports",
              "gap": "用调研数据写一页分析简报，给出一条可执行建议。",
              "links": [
                {
                  "reference": "mining",
                  "kind": "covered",
                  "note": "课程要求用数据分析解决商业问题，并解释、评估分析方法。"
                },
                {
                  "reference": "marketing-plan",
                  "kind": "related",
                  "note": "互动营销策略给出业务背景，调研数据分析仍需另练。"
                }
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "project",
      "name": "创新科技项目专员",
      "en": "Project Officer – Innovation and Technology",
      "what": "分析业务数据，推动产品与合作项目落地。",
      "requirements": [
        {
          "id": "data-report",
          "title": "业务分析与看板",
          "quote": "Analyze business data and prepare insightful reports, dashboards, and presentations to support strategic planning and decision-making.",
          "parts": [
            {
              "label": "分析业务数据",
              "focus": "Analyze business data",
              "gap": "用一个业务指标描述问题、拆解数据并解释结果。",
              "links": [
                {
                  "reference": "mining",
                  "kind": "covered",
                  "note": "课程要求应用并解释数据分析方法，解决商业问题。"
                },
                {
                  "reference": "ml-libraries",
                  "kind": "partial",
                  "note": "可练习用机器学习工具处理商业问题。岗位要求的数据解读和报告仍需结合实际业务。"
                }
              ]
            },
            {
              "label": "制作业务看板",
              "focus": "reports, dashboards, and presentations",
              "gap": "把分析结果做成交互看板，并写明看板支持的决策。",
              "links": [
                {
                  "reference": "viz",
                  "kind": "partial",
                  "note": "课程涉及数据可视化，完整的决策看板需要再练。"
                }
              ]
            }
          ]
        },
        {
          "id": "excel",
          "title": "Excel 高级分析",
          "quote": "Advanced proficiency in Microsoft Excel, including Pivot Tables, Power Query, dashboard development, and complex formulas.",
          "parts": [
            {
              "label": "透视表与 Power Query",
              "focus": "Pivot Tables, Power Query",
              "gap": "用 Power Query 清洗多张表，再用透视表按月份汇总。",
              "links": []
            }
          ]
        },
        {
          "id": "powerbi",
          "title": "Power BI 可视化",
          "quote": "Hands-on experience with Power BI for data visualization, reporting, and business insights generation, is a strong plus.",
          "parts": [
            {
              "label": "在 Power BI 交付报表",
              "focus": "Power BI for data visualization, reporting",
              "gap": "做一份 Power BI 报表，设置模型关系和可交互筛选。",
              "links": [
                {
                  "reference": "viz",
                  "kind": "partial",
                  "note": "有可视化学习内容，课程片段未展示 Power BI 操作。"
                }
              ]
            }
          ]
        },
        {
          "id": "gtm",
          "title": "应用迭代与增长",
          "quote": "Support the development and enhancement of business applications, while contributing to go-to-market (GTM) initiatives and business growth strategies.",
          "parts": [
            {
              "label": "为 Web 应用选技术方案",
              "focus": "development and enhancement of business applications",
              "gap": "给一个业务需求写技术备选方案和取舍。",
              "links": [
                {
                  "reference": "web-tools",
                  "kind": "covered",
                  "note": "网站工程课程要求根据项目需求选择建站方案与工具。"
                }
              ]
            },
            {
              "label": "制定上线与增长计划",
              "focus": "go-to-market (GTM) initiatives and business growth strategies",
              "gap": "为小型产品写上线计划，列出目标用户、渠道和验证指标。",
              "links": [
                {
                  "reference": "business-model",
                  "kind": "partial",
                  "note": "盈利模式分析可帮助验证商业假设，上市执行仍需练习。"
                },
                {
                  "reference": "marketing-plan",
                  "kind": "partial",
                  "note": "互动营销策略能帮助思考用户与触达，实际 GTM 仍需推进。"
                }
              ]
            }
          ]
        },
        {
          "id": "partners",
          "title": "协调项目合作方",
          "quote": "Coordinate programmes and account activities, including liaising with external partners, arranging meetings, and supporting vendor management processes.",
          "parts": [
            {
              "label": "安排协作并推进交付",
              "focus": "liaising with external partners",
              "gap": "组织一次跨团队项目，记录里程碑、会议行动项和风险。",
              "links": [
                {
                  "reference": "transform-teams",
                  "kind": "related",
                  "note": "课程列出团队协作目标，可作为起点。外部合作方和供应商协调需要练习。"
                }
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "developer",
      "name": "AI 全栈开发工程师",
      "en": "Full Stack Developer (AI, Agentic Systems & Automation Focused)",
      "what": "交付 Web 应用，把 AI 工作流集成到产品中。",
      "requirements": [
        {
          "id": "fullstack",
          "title": "构建全栈 Web 应用",
          "quote": "Design, develop, and maintain full-stack applications (backend in Python, frontend in React/Next.js/Vue.Js);",
          "parts": [
            {
              "label": "设计网站实现方案",
              "focus": "Design, develop, and maintain full-stack applications",
              "gap": "为一项用户需求选前后端技术方案，写出关键接口。",
              "links": [
                {
                  "reference": "web-tools",
                  "kind": "covered",
                  "note": "课程明确要求按项目需求选择建站办法与工具。"
                },
                {
                  "reference": "web-intro",
                  "kind": "related",
                  "note": "网页设计与实现是课程主题，未写明全栈开发过程。"
                }
              ]
            },
            {
              "label": "用指定技术栈开发与维护",
              "focus": "backend in Python, frontend in React/Next.js/Vue.Js",
              "gap": "用 Python API 加一个指定前端框架做可部署的应用。",
              "links": [
                {
                  "reference": "web-standards",
                  "kind": "partial",
                  "note": "课程主题包括 Web 标准和 JavaScript，仍需在指定框架上交付。"
                }
              ]
            }
          ]
        },
        {
          "id": "agents",
          "title": "构建多智能体工作流",
          "quote": "Build AI workflows and multi-agent systems that perform autonomous actions;",
          "parts": [
            {
              "label": "实现可控的任务流程",
              "focus": "AI workflows and multi-agent systems",
              "gap": "做一条包含工具调用、观测日志和失败恢复的多步工作流。",
              "links": []
            }
          ]
        },
        {
          "id": "rag",
          "title": "集成 RAG 检索系统",
          "quote": "Develop and integrate RAG (Retrieval-Augmented Generation) systems and AI pipelines, managing vector databases and context windows effectively;",
          "parts": [
            {
              "label": "实现向量检索与上下文管理",
              "focus": "managing vector databases and context windows effectively",
              "gap": "把文档入库，接入检索和引用，给召回与回答设定测试样例。",
              "links": [
                {
                  "reference": "graph-llm",
                  "kind": "related",
                  "note": "课程涉及图谱与大模型。向量检索、召回测试和上下文管理需要另做项目。"
                }
              ]
            }
          ]
        },
        {
          "id": "delivery",
          "title": "自动化测试与交付",
          "quote": "Implement CI/CD pipelines, automated testing, and DevOps practices for reliable software delivery;",
          "parts": [
            {
              "label": "配置测试与发布流程",
              "focus": "CI/CD pipelines, automated testing",
              "gap": "给 Web 项目配置一条自动测试、构建和部署流程。",
              "links": [
                {
                  "reference": "web-intro",
                  "kind": "related",
                  "note": "课程主题包含测试，尚需练习自动化与持续交付。"
                }
              ]
            }
          ]
        },
        {
          "id": "cloud",
          "title": "部署可扩展应用",
          "quote": "Experienced in deploying scalable apps on AWS, Azure, or GCP (Serverless, Containers/Docker), AI concepts, and DevOps practices (CI/CD, testing);",
          "parts": [
            {
              "label": "用云服务改进 Web 实现",
              "focus": "deploying scalable apps",
              "gap": "比较托管与容器方案，选定可扩容的架构。",
              "links": [
                {
                  "reference": "web-cloud",
                  "kind": "covered",
                  "note": "课程提出用云服务简化网站实现，讨论网站性能优化。"
                }
              ]
            },
            {
              "label": "实践云端部署与维护",
              "focus": "AWS, Azure, or GCP (Serverless, Containers/Docker)",
              "gap": "部署到指定云平台，记录负载、告警和回滚方案。",
              "links": [
                {
                  "reference": "web-cloud",
                  "kind": "partial",
                  "note": "课程提到云服务与优化，具体平台部署仍需项目记录。"
                }
              ]
            }
          ]
        }
      ]
    }
  ],
  "courseStory": {
    "context": [
      "CLO1. Understand the framework behind innovative and profitable Web 2.0 businesses cases and trends in US and Asia",
      "CLO2. Learn web business model analysis - how to map, create and analyze profitability"
    ],
    "reference": "media",
    "topic": "社交与移动媒体策略分析运用",
    "verb": "use",
    "action": "使用",
    "role": "digital",
    "requirement": "social",
    "requirementLabel": "社交媒体管理",
    "summary": "课程支持策略分析与应用，指定平台仍需实操。"
  },
  "roleStory": {
    "role": "developer",
    "requirement": "fullstack",
    "reference": "web-tools",
    "topic": "按项目需求选建站方案和工具",
    "summary": "课程覆盖了建站方案选择，完整全栈交付仍需项目练习。"
  },
  "levels": [
    {
      "name": "了解",
      "action": "识别主题",
      "title": "接触网页设计、实现与测试",
      "reference": "web-intro",
      "reason": "这里是一条每周主题。它说明课程涉及网页设计，动作深度从主题识别起算。"
    },
    {
      "name": "理解",
      "action": "理解要素",
      "title": "理解互动营销策略的要素",
      "reference": "marketing-plan",
      "reason": "大纲点出识别、差异化、互动和定制。重点在于理解这些要素在策略里的作用。"
    },
    {
      "name": "应用",
      "action": "使用方法",
      "title": "把媒体策略用到工作情境",
      "reference": "media",
      "reason": "大纲要求使用社交与移动媒体策略，还要考虑策略能否适应给定的工作场景。"
    },
    {
      "name": "分析与评价",
      "action": "评价优劣",
      "title": "评估商业数据分析方法",
      "reference": "mining",
      "focus": "assess the strengths and weaknesses",
      "reason": "完成分析之后，还需要评价方法的长处和局限，说明为何选用它。"
    },
    {
      "name": "设计与创造",
      "action": "设计与建模",
      "title": "为实际场景设计知识图谱",
      "reference": "graph-design",
      "reason": "在不同领域的实际场景中设计并建模，产出一套适合该场景的图谱。"
    }
  ],
  "terminal": {
    "gaps": {
      "code": "PREFIX kg: <https://example.org/curriculum-workforce/>\nPREFIX rdfs: <http://www.w3.org/2000/01/rdf-schema#>\n\nSELECT DISTINCT ?role ?task ?practice WHERE {\n  ?requirement kg:role/rdfs:label ?role ;\n               kg:part ?part .\n  ?part rdfs:label ?task ;\n        kg:practice ?practice .\n  FILTER NOT EXISTS {\n    ?assessment kg:task ?part ; kg:status \"supported\" .\n  }\n}\nORDER BY ?role ?task",
      "columns": [
        "role",
        "task",
        "practice"
      ],
      "rows": [
        [
          "AI 全栈开发工程师",
          "实现可控的任务流程",
          "做一条包含工具调用、观测日志和失败恢复的多步工作流。"
        ],
        [
          "AI 全栈开发工程师",
          "实现向量检索与上下文管理",
          "把文档入库，接入检索和引用，给召回与回答设定测试样例。"
        ],
        [
          "AI 全栈开发工程师",
          "实践云端部署与维护",
          "部署到指定云平台，记录负载、告警和回滚方案。"
        ],
        [
          "AI 全栈开发工程师",
          "用指定技术栈开发与维护",
          "用 Python API 加一个指定前端框架做可部署的应用。"
        ],
        [
          "AI 全栈开发工程师",
          "配置测试与发布流程",
          "给 Web 项目配置一条自动测试、构建和部署流程。"
        ],
        [
          "创新科技项目专员",
          "制作业务看板",
          "把分析结果做成交互看板，并写明看板支持的决策。"
        ],
        [
          "创新科技项目专员",
          "制定上线与增长计划",
          "为小型产品写上线计划，列出目标用户、渠道和验证指标。"
        ],
        [
          "创新科技项目专员",
          "在 Power BI 交付报表",
          "做一份 Power BI 报表，设置模型关系和可交互筛选。"
        ],
        [
          "创新科技项目专员",
          "安排协作并推进交付",
          "组织一次跨团队项目，记录里程碑、会议行动项和风险。"
        ],
        [
          "创新科技项目专员",
          "透视表与 Power Query",
          "用 Power Query 清洗多张表，再用透视表按月份汇总。"
        ],
        [
          "数字营销专员",
          "实操品牌账号",
          "运营一个真实或练习账号，记录排期、发布与复盘。"
        ],
        [
          "数字营销专员",
          "实施优化并验证结果",
          "做一次小型 A/B 测试，记录调整前后的效果。"
        ],
        [
          "数字营销专员",
          "收集市场信息",
          "选一个产品，按统一口径收集竞品价格、定位和渠道。"
        ],
        [
          "数字营销专员",
          "更新并发布网站内容",
          "用 CMS 更新一页内容，检查预览并练习发布。"
        ],
        [
          "数字营销专员",
          "配置并监测追踪",
          "在测试页面配置转化事件，再检查漏斗是否正确记录。"
        ]
      ]
    },
    "evidence": {
      "code": "PREFIX kg: <https://example.org/curriculum-workforce/>\nPREFIX rdfs: <http://www.w3.org/2000/01/rdf-schema#>\n\nSELECT ?course ?task ?outline ?jd WHERE {\n  ?assessment kg:status \"supported\" ;\n              kg:course/rdfs:label ?course ;\n              kg:task/rdfs:label ?task ;\n              kg:evidence/kg:text ?outline ;\n              kg:requirement/kg:quote ?jd .\n}\nORDER BY ?course ?task",
      "columns": [
        "course",
        "task",
        "outline",
        "jd"
      ],
      "rows": [
        [
          "Course 1",
          "用营销指标评估活动",
          "3. Metrics for Interactive Marketing",
          "Identify, evaluate, and take actions to improve campaigns' effectiveness"
        ],
        [
          "Course 2",
          "分析并应用社媒策略",
          "CLO3. Analyze and use social and mobile media strategies in light of their adaptability to specific workplace contexts",
          "Manage social media (WeChat, Xiaohongshu, Douyin, Facebook, Instagram), set & monitor conversion tracking, and update the company website"
        ],
        [
          "Course 3",
          "分析业务数据",
          "CLO3. Apply and interpret data analytic approaches to solve business problems, and assess the strengths and weaknesses of these data analytic approaches",
          "Analyze business data and prepare insightful reports, dashboards, and presentations to support strategic planning and decision-making."
        ],
        [
          "Course 3",
          "分析数据并解释结果",
          "CLO3. Apply and interpret data analytic approaches to solve business problems, and assess the strengths and weaknesses of these data analytic approaches",
          "Conduct market research with analysis reports"
        ],
        [
          "Course 4",
          "为 Web 应用选技术方案",
          "CLO2. Be able to identify appropriate approaches and tools for building websites based on project needs.",
          "Support the development and enhancement of business applications, while contributing to go-to-market (GTM) initiatives and business growth strategies."
        ],
        [
          "Course 4",
          "用云服务改进 Web 实现",
          "CLO3. Know how to simplify website implementations by using library frameworks and cloud services, and how to optimize the performance and popularity of websites.",
          "Experienced in deploying scalable apps on AWS, Azure, or GCP (Serverless, Containers/Docker), AI concepts, and DevOps practices (CI/CD, testing);"
        ],
        [
          "Course 4",
          "设计网站实现方案",
          "CLO2. Be able to identify appropriate approaches and tools for building websites based on project needs.",
          "Design, develop, and maintain full-stack applications (backend in Python, frontend in React/Next.js/Vue.Js);"
        ]
      ]
    },
    "shacl": {
      "code": "@prefix kg: <https://example.org/curriculum-workforce/> .\n@prefix sh: <http://www.w3.org/ns/shacl#> .\n@prefix xsd: <http://www.w3.org/2001/XMLSchema#> .\n\nkg:AssessmentShape\n    a sh:NodeShape ;\n    sh:targetClass kg:Assessment ;\n    sh:property [ sh:path kg:course ; sh:class kg:Course ; sh:minCount 1 ; sh:maxCount 1 ] ;\n    sh:property [ sh:path kg:requirement ; sh:class kg:Requirement ; sh:minCount 1 ; sh:maxCount 1 ] ;\n    sh:property [ sh:path kg:task ; sh:class kg:Task ; sh:minCount 1 ; sh:maxCount 1 ] ;\n    sh:property [ sh:path kg:status ; sh:in (\"supported\" \"partial\" \"related\") ; sh:minCount 1 ; sh:maxCount 1 ] ;\n    sh:property [ sh:path kg:evidence ; sh:class kg:Evidence ; sh:minCount 1 ; sh:maxCount 1 ] ;\n    sh:property [ sh:path kg:limitation ; sh:datatype xsd:string ; sh:minLength 1 ; sh:minCount 1 ; sh:maxCount 1 ] .\n\nkg:EvidenceShape\n    a sh:NodeShape ;\n    sh:targetClass kg:Evidence ;\n    sh:property [ sh:path kg:sourceType ; sh:minLength 1 ; sh:datatype xsd:string ; sh:minCount 1 ; sh:maxCount 1 ] ;\n    sh:property [ sh:path kg:text ; sh:minLength 1 ; sh:datatype xsd:string ; sh:minCount 1 ; sh:maxCount 1 ] .\n\nkg:RequirementShape\n    a sh:NodeShape ;\n    sh:targetClass kg:Requirement ;\n    sh:property [ sh:path kg:quote ; sh:datatype xsd:string ; sh:minLength 1 ; sh:minCount 1 ; sh:maxCount 1 ] .",
      "columns": [
        "conforms",
        "assessments"
      ],
      "rows": [
        [
          true,
          24
        ]
      ]
    }
  }
};
