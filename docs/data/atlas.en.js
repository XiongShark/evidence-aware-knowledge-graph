globalThis.courseAtlas = {
  "courses": [
    {
      "id": "marketing",
      "code": "ECOM6014",
      "name": "E-marketing",
      "label": "E-marketing",
      "what": "Assess campaigns using interactive marketing strategies and metrics."
    },
    {
      "id": "strategy",
      "code": "ECOM7121",
      "name": "Dynamic digital capabilities",
      "label": "Dynamic Digital Capabilities",
      "what": "Apply social and mobile media strategies in different work settings."
    },
    {
      "id": "analytics",
      "code": "ICOM6044",
      "name": "Data science for business",
      "label": "Data Science for Business",
      "what": "Use data analysis to solve business problems and evaluate different methods."
    },
    {
      "id": "web",
      "code": "ICOM6034",
      "name": "Website engineering",
      "label": "Website Engineering",
      "what": "Choose website approaches and tools to suit project requirements."
    },
    {
      "id": "commerce",
      "code": "ECOM6013",
      "name": "E-commerce technologies",
      "label": "E-commerce Technologies",
      "what": "Learn the fundamentals of e-commerce technology and web design."
    },
    {
      "id": "graphs",
      "code": "ICOM7128",
      "name": "Knowledge graphs",
      "label": "Knowledge Graphs",
      "what": "Design, model and evaluate knowledge graphs for real-world settings."
    },
    {
      "id": "machine-learning",
      "code": "ECOM7126",
      "name": "Machine learning for business and e-commerce",
      "label": "Machine Learning for Business and E-commerce",
      "what": "Use machine learning tools in business settings."
    },
    {
      "id": "transformation",
      "code": "ECOM7127",
      "name": "Digital transformation: strategy and people",
      "label": "Digital Transformation",
      "what": "Understand how strategy, technology and processes shape digital transformation."
    }
  ],
  "sources": {
    "metrics": {
      "course": "marketing",
      "origin": "Weekly topic",
      "quote": "3. Metrics for Interactive Marketing",
      "focus": "Metrics for Interactive Marketing",
      "level": null
    },
    "media": {
      "course": "strategy",
      "origin": "Learning outcome · CLO3",
      "quote": "CLO3. Analyze and use social and mobile media strategies in light of their adaptability to specific workplace contexts",
      "focus": "Analyze and use social and mobile media strategies",
      "level": 3
    },
    "mining": {
      "course": "analytics",
      "origin": "Learning outcome · CLO3",
      "quote": "CLO3. Apply and interpret data analytic approaches to solve business problems, and assess the strengths and weaknesses of these data analytic approaches",
      "focus": "Apply and interpret data analytic approaches to solve business problems",
      "level": 4
    },
    "viz": {
      "course": "analytics",
      "origin": "Weekly topic",
      "quote": "2. Exploring and Visualizing Data",
      "focus": "Visualizing Data",
      "level": null
    },
    "web-tools": {
      "course": "web",
      "origin": "Learning outcome · CLO2",
      "quote": "CLO2. Be able to identify appropriate approaches and tools for building websites based on project needs.",
      "focus": "identify appropriate approaches and tools for building websites",
      "level": 5
    },
    "web-cloud": {
      "course": "web",
      "origin": "Learning outcome · CLO3",
      "quote": "CLO3. Know how to simplify website implementations by using library frameworks and cloud services, and how to optimize the performance and popularity of websites.",
      "focus": "library frameworks and cloud services",
      "level": 4
    },
    "web-standards": {
      "course": "web",
      "origin": "Weekly topic",
      "quote": "1. Enabling standards and technologies - part 1 (HTML, CSS, and JavaScript)",
      "focus": "HTML, CSS, and JavaScript",
      "level": null
    },
    "web-intro": {
      "course": "commerce",
      "origin": "Weekly topic",
      "quote": "Web Design, Implementation and Testing",
      "focus": "Web Design, Implementation and Testing",
      "level": 1
    },
    "business-model": {
      "course": "strategy",
      "origin": "Learning outcome · CLO2",
      "quote": "CLO2. Learn web business model analysis - how to map, create and analyze profitability",
      "focus": "map, create and analyze profitability",
      "level": 5
    },
    "marketing-plan": {
      "course": "marketing",
      "origin": "Learning outcome · CLO1",
      "quote": "CLO1. Understand the key components of an interactive marketing strategy: identification, differentiation, interaction, and customization",
      "focus": "interactive marketing strategy",
      "level": 2
    },
    "graph-llm": {
      "course": "graphs",
      "origin": "Course description",
      "quote": "graph querying, large language models in graphs, and graph conformance rules",
      "focus": "large language models in graphs",
      "level": 2
    },
    "graph-design": {
      "course": "graphs",
      "origin": "Learning outcome · CLO2",
      "quote": "CLO2. Skills - design, model, analyse and evaluate knowledge graphs in different application domains and real-world scenarios.",
      "focus": "design, model",
      "level": 5
    },
    "ml-libraries": {
      "course": "machine-learning",
      "origin": "Learning outcome · CLO3",
      "quote": "Learn how to use the commonly available libraries, packages and tools for ML available",
      "focus": "use the commonly available libraries, packages and tools for ML",
      "level": 3
    },
    "transform-teams": {
      "course": "transformation",
      "origin": "Learning outcome · CLO5",
      "quote": "CLO5. Be able to work in teams effectively",
      "focus": "work in teams effectively",
      "level": 1
    }
  },
  "roles": [
    {
      "id": "digital",
      "name": "Digital Marketing Specialist",
      "en": "Digital Marketing Officer / Assistant Manager",
      "what": "Assess campaign performance and manage social media channels.",
      "requirements": [
        {
          "id": "campaign",
          "title": "Evaluate and improve campaigns",
          "quote": "Identify, evaluate, and take actions to improve campaigns' effectiveness",
          "parts": [
            {
              "label": "Assess campaigns using marketing metrics",
              "focus": "evaluate",
              "gap": "Choose marketing metrics and write a campaign performance review.",
              "links": [
                {
                  "reference": "metrics",
                  "kind": "covered",
                  "note": "The course covers marketing metrics for assessing campaign performance."
                }
              ]
            },
            {
              "label": "Make improvements and measure the results",
              "focus": "take actions to improve",
              "gap": "Run a small A/B test and record the effect of the change.",
              "links": [
                {
                  "reference": "metrics",
                  "kind": "partial",
                  "note": "The metrics help identify what to improve. The outline does not show how changes or experiments are carried out."
                }
              ]
            }
          ]
        },
        {
          "id": "social",
          "title": "Manage social media accounts",
          "quote": "Manage social media (WeChat, Xiaohongshu, Douyin, Facebook, Instagram), set & monitor conversion tracking, and update the company website",
          "parts": [
            {
              "label": "Analyse and apply social media strategies",
              "focus": "Manage social media",
              "gap": "Choose a platform and a business scenario, then write a content strategy and define its metrics.",
              "links": [
                {
                  "reference": "media",
                  "kind": "covered",
                  "note": "The course asks students to analyse and apply social and mobile media strategies in a work setting."
                }
              ]
            },
            {
              "label": "Run a brand account on a specific platform",
              "focus": "WeChat, Xiaohongshu, Douyin, Facebook, Instagram",
              "gap": "Run a real or practice account. Keep a content calendar, publish posts and review their performance.",
              "links": [
                {
                  "reference": "media",
                  "kind": "partial",
                  "note": "The course covers social media strategy. Managing an account on a specific platform takes hands-on practice."
                }
              ]
            }
          ]
        },
        {
          "id": "tracking",
          "title": "Set up conversion tracking",
          "quote": "Manage social media (WeChat, Xiaohongshu, Douyin, Facebook, Instagram), set & monitor conversion tracking, and update the company website",
          "parts": [
            {
              "label": "Configure and monitor tracking",
              "focus": "set & monitor conversion tracking",
              "gap": "Set up conversion events on a test page and check that the funnel records them correctly.",
              "links": [
                {
                  "reference": "metrics",
                  "kind": "partial",
                  "note": "Marketing metrics help decide what to measure. Setting up and monitoring tracking events requires separate practice."
                }
              ]
            }
          ]
        },
        {
          "id": "site-content",
          "title": "Update the company website",
          "quote": "Manage social media (WeChat, Xiaohongshu, Douyin, Facebook, Instagram), set & monitor conversion tracking, and update the company website",
          "parts": [
            {
              "label": "Update and publish website content",
              "focus": "update the company website",
              "gap": "Update a page in a CMS, check the preview and practise publishing it.",
              "links": [
                {
                  "reference": "web-intro",
                  "kind": "related",
                  "note": "The outline lists web design, implementation and testing. Updating content in a CMS still requires practice."
                },
                {
                  "reference": "web-tools",
                  "kind": "related",
                  "note": "The course covers building websites and choosing tools. Day-to-day publishing calls for a separate workflow."
                }
              ]
            }
          ]
        },
        {
          "id": "research",
          "title": "Market research and analysis",
          "quote": "Conduct market research with analysis reports",
          "parts": [
            {
              "label": "Collect market information",
              "focus": "Conduct market research",
              "gap": "Pick a product and gather comparable data on competitor pricing, positioning and sales channels.",
              "links": []
            },
            {
              "label": "Analyse data and interpret the results",
              "focus": "analysis reports",
              "gap": "Write a one-page brief from research data and propose one action.",
              "links": [
                {
                  "reference": "mining",
                  "kind": "covered",
                  "note": "The course asks students to solve business problems with data, then explain and evaluate their methods."
                },
                {
                  "reference": "marketing-plan",
                  "kind": "related",
                  "note": "Interactive marketing strategy provides context. Analysing market research data takes further practice."
                }
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "project",
      "name": "Innovation and Technology Project Officer",
      "en": "Project Officer – Innovation and Technology",
      "what": "Analyse business data and help deliver product and partnership projects.",
      "requirements": [
        {
          "id": "data-report",
          "title": "Business analysis and dashboards",
          "quote": "Analyze business data and prepare insightful reports, dashboards, and presentations to support strategic planning and decision-making.",
          "parts": [
            {
              "label": "Analyse business data",
              "focus": "Analyze business data",
              "gap": "Use a business metric to frame a problem, break down the data and interpret the results.",
              "links": [
                {
                  "reference": "mining",
                  "kind": "covered",
                  "note": "The course asks students to apply and explain analysis methods to solve business problems."
                },
                {
                  "reference": "ml-libraries",
                  "kind": "partial",
                  "note": "The course offers practice with machine learning tools. Interpreting data and reporting findings still calls for a real business context."
                }
              ]
            },
            {
              "label": "Build business dashboards",
              "focus": "reports, dashboards, and presentations",
              "gap": "Turn the analysis into an interactive dashboard and explain which decisions it supports.",
              "links": [
                {
                  "reference": "viz",
                  "kind": "partial",
                  "note": "The course covers data visualisation. Building a full dashboard for decision-making takes further practice."
                }
              ]
            }
          ]
        },
        {
          "id": "excel",
          "title": "Advanced Excel analysis",
          "quote": "Advanced proficiency in Microsoft Excel, including Pivot Tables, Power Query, dashboard development, and complex formulas.",
          "parts": [
            {
              "label": "Use PivotTables and Power Query",
              "focus": "Pivot Tables, Power Query",
              "gap": "Clean several tables in Power Query and summarise them by month in a PivotTable.",
              "links": []
            }
          ]
        },
        {
          "id": "powerbi",
          "title": "Power BI visualisation",
          "quote": "Hands-on experience with Power BI for data visualization, reporting, and business insights generation, is a strong plus.",
          "parts": [
            {
              "label": "Deliver reports in Power BI",
              "focus": "Power BI for data visualization, reporting",
              "gap": "Build a Power BI report with model relationships and interactive filters.",
              "links": [
                {
                  "reference": "viz",
                  "kind": "partial",
                  "note": "The course covers visualisation, and the excerpt does not show work in Power BI."
                }
              ]
            }
          ]
        },
        {
          "id": "gtm",
          "title": "Product iteration and growth",
          "quote": "Support the development and enhancement of business applications, while contributing to go-to-market (GTM) initiatives and business growth strategies.",
          "parts": [
            {
              "label": "Choose a technical approach for a web application",
              "focus": "development and enhancement of business applications",
              "gap": "Write up technical options and trade-offs for a business requirement.",
              "links": [
                {
                  "reference": "web-tools",
                  "kind": "covered",
                  "note": "Website Engineering asks students to select approaches and tools based on project requirements."
                }
              ]
            },
            {
              "label": "Plan a launch and growth programme",
              "focus": "go-to-market (GTM) initiatives and business growth strategies",
              "gap": "Write a launch plan for a small product covering users, channels and success measures.",
              "links": [
                {
                  "reference": "business-model",
                  "kind": "partial",
                  "note": "Analysing revenue models can help test business assumptions. Executing a launch takes further practice."
                },
                {
                  "reference": "marketing-plan",
                  "kind": "partial",
                  "note": "Interactive marketing strategy helps with audience and channel choices. Delivering a go-to-market plan takes separate practice."
                }
              ]
            }
          ]
        },
        {
          "id": "partners",
          "title": "Coordinate with project partners",
          "quote": "Coordinate programmes and account activities, including liaising with external partners, arranging meetings, and supporting vendor management processes.",
          "parts": [
            {
              "label": "Plan collaboration and keep delivery on track",
              "focus": "liaising with external partners",
              "gap": "Coordinate a cross-team project and document milestones, action items and risks.",
              "links": [
                {
                  "reference": "transform-teams",
                  "kind": "related",
                  "note": "The teamwork outcome offers a starting point. Coordinating external partners and suppliers takes further practice."
                }
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "developer",
      "name": "AI Full-Stack Developer",
      "en": "Full Stack Developer (AI, Agentic Systems & Automation Focused)",
      "what": "Deliver web applications and integrate AI workflows into products.",
      "requirements": [
        {
          "id": "fullstack",
          "title": "Build full-stack web applications",
          "quote": "Design, develop, and maintain full-stack applications (backend in Python, frontend in React/Next.js/Vue.Js);",
          "parts": [
            {
              "label": "Design a website implementation approach",
              "focus": "Design, develop, and maintain full-stack applications",
              "gap": "Choose front-end and back-end technologies for a user requirement and outline the key interfaces.",
              "links": [
                {
                  "reference": "web-tools",
                  "kind": "covered",
                  "note": "The outline explicitly asks students to choose approaches and tools for building websites based on project requirements."
                },
                {
                  "reference": "web-intro",
                  "kind": "related",
                  "note": "The course covers web design and implementation. The excerpt does not describe a full-stack development process."
                }
              ]
            },
            {
              "label": "Develop and maintain software with the specified stack",
              "focus": "backend in Python, frontend in React/Next.js/Vue.Js",
              "gap": "Build a deployable application using a Python API and one of the listed front-end frameworks.",
              "links": [
                {
                  "reference": "web-standards",
                  "kind": "partial",
                  "note": "The course covers web standards and JavaScript. Delivering with one of the specified frameworks takes further practice."
                }
              ]
            }
          ]
        },
        {
          "id": "agents",
          "title": "Build multi-agent workflows",
          "quote": "Build AI workflows and multi-agent systems that perform autonomous actions;",
          "parts": [
            {
              "label": "Implement a workflow you can monitor and control",
              "focus": "AI workflows and multi-agent systems",
              "gap": "Build a multi-step workflow with tool calls, logging and failure recovery.",
              "links": []
            }
          ]
        },
        {
          "id": "rag",
          "title": "Integrate a RAG system",
          "quote": "Develop and integrate RAG (Retrieval-Augmented Generation) systems and AI pipelines, managing vector databases and context windows effectively;",
          "parts": [
            {
              "label": "Implement vector retrieval and context management",
              "focus": "managing vector databases and context windows effectively",
              "gap": "Ingest documents, connect retrieval and citations, then test retrieval quality and answers with example queries.",
              "links": [
                {
                  "reference": "graph-llm",
                  "kind": "related",
                  "note": "The course covers graphs and large language models. Vector retrieval, retrieval testing and context management call for a separate project."
                }
              ]
            }
          ]
        },
        {
          "id": "delivery",
          "title": "Automate testing and delivery",
          "quote": "Implement CI/CD pipelines, automated testing, and DevOps practices for reliable software delivery;",
          "parts": [
            {
              "label": "Set up testing and release pipelines",
              "focus": "CI/CD pipelines, automated testing",
              "gap": "Set up an automated test, build and deployment pipeline for a web project.",
              "links": [
                {
                  "reference": "web-intro",
                  "kind": "related",
                  "note": "Testing is a course topic. Automation and continuous delivery take further practice."
                }
              ]
            }
          ]
        },
        {
          "id": "cloud",
          "title": "Deploy scalable applications",
          "quote": "Experienced in deploying scalable apps on AWS, Azure, or GCP (Serverless, Containers/Docker), AI concepts, and DevOps practices (CI/CD, testing);",
          "parts": [
            {
              "label": "Use cloud services to improve a web application",
              "focus": "deploying scalable apps",
              "gap": "Compare managed hosting and containers, then choose an architecture that can scale.",
              "links": [
                {
                  "reference": "web-cloud",
                  "kind": "covered",
                  "note": "The course considers cloud services for simpler website implementation and covers website performance optimisation."
                }
              ]
            },
            {
              "label": "Practise cloud deployment and maintenance",
              "focus": "AWS, Azure, or GCP (Serverless, Containers/Docker)",
              "gap": "Deploy to the specified cloud platform and document load, alerts and a rollback plan.",
              "links": [
                {
                  "reference": "web-cloud",
                  "kind": "partial",
                  "note": "The course mentions cloud services and optimisation. Deployment to a specific platform needs its own project evidence."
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
    "topic": "Analyse and apply social and mobile media strategies",
    "verb": "use",
    "action": "Use",
    "role": "digital",
    "requirement": "social",
    "requirementLabel": "Social media management",
    "summary": "The course supports strategy analysis and application. Running an account on a specific platform takes practice."
  },
  "roleStory": {
    "role": "developer",
    "requirement": "fullstack",
    "reference": "web-tools",
    "topic": "Choose website approaches and tools for the project",
    "summary": "The course covers choosing a website approach. Full-stack delivery takes a separate project."
  },
  "levels": [
    {
      "name": "Awareness",
      "action": "Recognise the topic",
      "title": "Encounter web design, implementation and testing",
      "reference": "web-intro",
      "reason": "This weekly topic shows that the course covers web design. It supports awareness of the topic."
    },
    {
      "name": "Understanding",
      "action": "Explain key elements",
      "title": "Understand the elements of interactive marketing strategy",
      "reference": "marketing-plan",
      "reason": "The outline names identification, differentiation, interaction and customisation. The focus is on understanding what each contributes to a strategy."
    },
    {
      "name": "Application",
      "action": "Apply a method",
      "title": "Apply media strategies in a work setting",
      "reference": "media",
      "reason": "The outline asks students to use social and mobile media strategies and consider how they fit the work setting."
    },
    {
      "name": "Analysis and evaluation",
      "action": "Evaluate strengths and limitations",
      "title": "Evaluate methods for business data analysis",
      "reference": "mining",
      "focus": "assess the strengths and weaknesses",
      "reason": "After completing the analysis, students evaluate the method's strengths and limitations and justify their choice."
    },
    {
      "name": "Design and creation",
      "action": "Design and model",
      "title": "Design a knowledge graph for a real-world setting",
      "reference": "graph-design",
      "reason": "Students design and model a knowledge graph that fits a real-world setting in a particular domain."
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
          "AI Full-Stack Developer",
          "Develop and maintain software with the specified stack",
          "Build a deployable application using a Python API and one of the listed front-end frameworks."
        ],
        [
          "AI Full-Stack Developer",
          "Implement a workflow you can monitor and control",
          "Build a multi-step workflow with tool calls, logging and failure recovery."
        ],
        [
          "AI Full-Stack Developer",
          "Implement vector retrieval and context management",
          "Ingest documents, connect retrieval and citations, then test retrieval quality and answers with example queries."
        ],
        [
          "AI Full-Stack Developer",
          "Practise cloud deployment and maintenance",
          "Deploy to the specified cloud platform and document load, alerts and a rollback plan."
        ],
        [
          "AI Full-Stack Developer",
          "Set up testing and release pipelines",
          "Set up an automated test, build and deployment pipeline for a web project."
        ],
        [
          "Digital Marketing Specialist",
          "Collect market information",
          "Pick a product and gather comparable data on competitor pricing, positioning and sales channels."
        ],
        [
          "Digital Marketing Specialist",
          "Configure and monitor tracking",
          "Set up conversion events on a test page and check that the funnel records them correctly."
        ],
        [
          "Digital Marketing Specialist",
          "Make improvements and measure the results",
          "Run a small A/B test and record the effect of the change."
        ],
        [
          "Digital Marketing Specialist",
          "Run a brand account on a specific platform",
          "Run a real or practice account. Keep a content calendar, publish posts and review their performance."
        ],
        [
          "Digital Marketing Specialist",
          "Update and publish website content",
          "Update a page in a CMS, check the preview and practise publishing it."
        ],
        [
          "Innovation and Technology Project Officer",
          "Build business dashboards",
          "Turn the analysis into an interactive dashboard and explain which decisions it supports."
        ],
        [
          "Innovation and Technology Project Officer",
          "Deliver reports in Power BI",
          "Build a Power BI report with model relationships and interactive filters."
        ],
        [
          "Innovation and Technology Project Officer",
          "Plan a launch and growth programme",
          "Write a launch plan for a small product covering users, channels and success measures."
        ],
        [
          "Innovation and Technology Project Officer",
          "Plan collaboration and keep delivery on track",
          "Coordinate a cross-team project and document milestones, action items and risks."
        ],
        [
          "Innovation and Technology Project Officer",
          "Use PivotTables and Power Query",
          "Clean several tables in Power Query and summarise them by month in a PivotTable."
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
          "Assess campaigns using marketing metrics",
          "3. Metrics for Interactive Marketing",
          "Identify, evaluate, and take actions to improve campaigns' effectiveness"
        ],
        [
          "Course 2",
          "Analyse and apply social media strategies",
          "CLO3. Analyze and use social and mobile media strategies in light of their adaptability to specific workplace contexts",
          "Manage social media (WeChat, Xiaohongshu, Douyin, Facebook, Instagram), set & monitor conversion tracking, and update the company website"
        ],
        [
          "Course 3",
          "Analyse business data",
          "CLO3. Apply and interpret data analytic approaches to solve business problems, and assess the strengths and weaknesses of these data analytic approaches",
          "Analyze business data and prepare insightful reports, dashboards, and presentations to support strategic planning and decision-making."
        ],
        [
          "Course 3",
          "Analyse data and interpret the results",
          "CLO3. Apply and interpret data analytic approaches to solve business problems, and assess the strengths and weaknesses of these data analytic approaches",
          "Conduct market research with analysis reports"
        ],
        [
          "Course 4",
          "Choose a technical approach for a web application",
          "CLO2. Be able to identify appropriate approaches and tools for building websites based on project needs.",
          "Support the development and enhancement of business applications, while contributing to go-to-market (GTM) initiatives and business growth strategies."
        ],
        [
          "Course 4",
          "Design a website implementation approach",
          "CLO2. Be able to identify appropriate approaches and tools for building websites based on project needs.",
          "Design, develop, and maintain full-stack applications (backend in Python, frontend in React/Next.js/Vue.Js);"
        ],
        [
          "Course 4",
          "Use cloud services to improve a web application",
          "CLO3. Know how to simplify website implementations by using library frameworks and cloud services, and how to optimize the performance and popularity of websites.",
          "Experienced in deploying scalable apps on AWS, Azure, or GCP (Serverless, Containers/Docker), AI concepts, and DevOps practices (CI/CD, testing);"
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
