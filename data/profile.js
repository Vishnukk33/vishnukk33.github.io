export const PROFILE = {
name: "Vishnu Krishnan",
shortName: "Vishnu",
role: "Applied AI Engineer & Data Scientist",
location: "San Jose, CA",
tagline:
"Building production LLM agents, evaluation pipelines, MCP tooling, and open-source inference systems.",
bio: [
"I am an Associate Data Scientist at iOPEX Technologies in San Jose, currently embedded on a ServiceNow client engagement as a Data Scientist and Software Engineer. Most of my day-to-day work sits at the intersection of applied AI and backend engineering: shipping production agent workflows, measuring them properly in LangSmith, debugging them in Splunk, and building MCP servers in FastAPI and TypeScript.",
"Earlier at iOPEX, I built a Multimodal RAG media-planning platform on Qdrant and co-architected Elevaite, an internal multi-agent orchestration framework. Before that, I completed my M.S. in Computer Science (Machine Learning) at Georgia Tech, where I was a Graduate Teaching Assistant for CS 4400 (Database Systems), and interned on Equifax's Model Monitoring team.",
"Outside of work, I contribute to open-source LLM inference engines, including merged Prometheus serving metrics in Basalt and a tool-calling streaming parser fix in vLLM."
],
currently:
"Shipping enterprise agent workflows, LangSmith evaluation pipelines, and MCP tooling for ServiceNow at iOPEX, and contributing to vLLM and Basalt.",
links: [
{
label: "GitHub",
url: "https://github.com/Vishnukk33",
display: "github.com/Vishnukk33",
external: true
},
{
label: "LinkedIn",
url: "https://www.linkedin.com/in/vishnukkrishnan/",
display: "linkedin.com/in/vishnukkrishnan",
external: true
},
{
label: "Google Scholar",
url: "https://scholar.google.com/citations?user=-qwIeaEAAAAJ&hl=en",
display: "Google Scholar",
external: true
}
],
openSource: [
{
repo: "jesdga95/basalt",
number: 1372,
status: "MERGED",
title:
"serve: expose conversation cache, expert, draft-position and memory figures in Prometheus",
summary:
"Exposed conversation cache, expert, draft-position, and memory serving figures in Prometheus for inference monitoring.",
url: "https://github.com/jesdga95/basalt/pull/1372",
projectNote: "Local AI inference engine optimized for NVIDIA Blackwell"
},
{
repo: "vllm-project/vllm",
number: 72113,
status: "OPEN",
title:
"[Bugfix][Tool Calling] Scope xlam and hunyuan_a13b streaming arg parsing to current tool",
summary:
"Scoped streaming argument parsing in the xlam and hunyuan_a13b tool-calling parsers to the active tool call.",
url: "https://github.com/vllm-project/vllm/pull/72113",
projectNote: "High-throughput LLM inference and serving engine"
}
],
experience: [
{
company: "iOPEX Technologies",
location: "San Jose, CA",
role: "Associate Data Scientist",
dates: "Jun 2024 - Present",
subRole: {
title: "ServiceNow Client Engagement (Data Scientist / Software Engineer)",
dates: "Aug 2025 - Present",
highlights: [
"Designed, prototyped, and shipped the Master Agreement Summarization Agent and Master Agreement Checklist extraction workflows in production using Azure OpenAI, ServiceNow AI Agent Studio, JavaScript, and prompt engineering, cutting legal document processing turnaround by >60%.",
"Defined evaluation metrics and benchmarking pipelines in LangSmith for an AI contract redlining agent across prompt variations to reach >92% extraction accuracy; built ServiceNow and LangSmith observability dashboards and diagnosed production issues in Splunk.",
"Built custom Model Context Protocol (MCP) servers in FastAPI (Python) and TypeScript to operationalize tool-use across ServiceNow instances, and built an automated defect-triage assistant integrated with Claude Code that reduced developer iteration cycles by ~40%."
]
},
highlights: [
"Built an enterprise AI media-planning platform using Multimodal RAG over 2+ years of advertising performance data with Qdrant, hybrid search, and cross-encoder re-ranking across copy and multimodal creative assets, cutting planning turnaround by 50%.",
"Co-architected Elevaite, an internal multi-agent orchestration framework, and built backend microservices and REST APIs using FastAPI (Python), LangChain, Node.js, TypeScript, and Docker containers with automated schema validation."
]
},
{
company: "Equifax (Model Monitoring)",
location: "Atlanta, GA",
role: "Data Science Intern",
dates: "May 2023 - Aug 2023",
highlights: [
"Deployed automated Apache Airflow pipelines across 200+ production gradient-boosted tree models (XGBoost), reducing anomaly flagging turnaround from 24 hours to 15 minutes.",
"Applied statistical time-series techniques (ARIMA, SARIMAX) to diagnose model drift."
]
}
],
projects: [
{
name: "Hy-Genie",
date: "Feb 2024",
award: "Hacklytics 2024 - 2nd Best Hack (200+ submissions)",
summary:
"Real-time hand-movement tracking application built with a Leap Motion Controller, Python, ML, and WebSockets to check thorough hand-washing.",
stack: ["Python", "Machine Learning", "Leap Motion", "WebSockets"],
url: "https://devfolio.co/projects/hygenie-making-hands-cleaner-one-step-at-a-time-fa67",
urlLabel: "Devfolio"
},
{
name: "Language Model Curriculum Learning (BabyBERTa)",
date: "Sep 2023 - Dec 2023",
award: null,
summary:
"Implemented a biLSTM-based child-directed training curriculum using Age-of-Acquisition (AoA) ordering and surprisal scores to improve data efficiency on BabyBERTa pretraining.",
stack: ["Python", "biLSTM", "BabyBERTa", "Curriculum Learning"],
url: "https://github.com/sid-sr/llm-curriculum-learning",
urlLabel: "GitHub"
},
{
name: "Analysis of US Elections 2020 through Real-Time Tweets",
date: "2020",
award: null,
summary:
"Streamed live tweets via Tweepy into SQLite and Firebase; built ML classifiers for political orientation, sentiment analysis, bot detection, and trend visualizations.",
stack: ["Python", "Tweepy", "SQLite", "Firebase", "Machine Learning"],
url: "https://github.com/Vishnukk33/Analysis-of-US-elections-2020-through-real-time-tweets",
urlLabel: "GitHub"
}
],
education: [
{
school: "Georgia Institute of Technology",
location: "Atlanta, GA",
degree: "M.S. in Computer Science, Specialization: Machine Learning",
dates: "Aug 2022 - May 2024",
details: ["Graduate Teaching Assistant, CS 4400: Database Systems"]
},
{
school: "SSN College of Engineering (Anna University Affiliate)",
location: "Chennai, India",
degree: "B.E. in Computer Science and Engineering",
dates: "Aug 2018 - Jun 2022",
details: []
}
],
certification: {
name: "Anthropic Claude Partner Developer Certification",
note: "Anthropic Partner Network credential"
},
skills: [
{
category: "Languages & Backend",
items: [
"Python",
"SQL",
"TypeScript",
"JavaScript",
"FastAPI",
"REST APIs",
"Node.js",
"Git",
"CI/CD"
]
},
{
category: "AI, LLMs & ML",
items: [
"Azure OpenAI",
"Anthropic Claude",
"LangGraph",
"LangChain",
"Model Context Protocol (MCP)",
"Prompt Engineering",
"Multimodal RAG",
"PyTorch",
"Scikit-learn",
"XGBoost",
"ARIMA / SARIMAX"
]
},
{
category: "Evaluation, Infra & Data",
items: [
"LangSmith",
"Splunk",
"ServiceNow AI Agent Studio",
"Docker",
"Helm",
"Apache Airflow",
"Qdrant",
"PostgreSQL",
"MongoDB",
"BigQuery"
]
}
],
footerNote:
"San Jose, CA. Static site with an optional in-browser local LLM."
};
export const KNOWLEDGE_CHUNKS = [
{
id: "overview",
topic: "overview",
title: "Background and Current Role",
keywords: [
"vishnu",
"krishnan",
"who",
"about",
"background",
"role",
"current",
"san jose",
"iopex",
"summary"
],
text: "Vishnu Krishnan is an Associate Data Scientist at iOPEX Technologies in San Jose, CA (Jun 2024 - Present), currently working on a ServiceNow client engagement (Aug 2025 - Present) as a Data Scientist and Software Engineer. He holds an M.S. in Computer Science (Machine Learning) from Georgia Tech, holds the Anthropic Claude Partner Developer Certification, and contributes to vLLM and Basalt."
},
{
id: "servicenow-agents",
topic: "experience",
title: "ServiceNow Master Agreement Agents",
keywords: [
"servicenow",
"master agreement",
"summarization",
"checklist",
"legal",
"azure openai",
"ai agent studio",
"javascript",
"prompt engineering",
"60%"
],
text: "On the ServiceNow client engagement at iOPEX Technologies (Aug 2025 - Present), Vishnu designed, prototyped, and shipped the Master Agreement Summarization Agent and Master Agreement Checklist extraction workflows in production using Azure OpenAI, ServiceNow AI Agent Studio, JavaScript, and prompt engineering. This work cut legal document processing turnaround by >60%."
},
{
id: "servicenow-eval",
topic: "experience",
title: "LLM Evaluation, LangSmith, and Observability",
keywords: [
"langsmith",
"evaluation",
"eval",
"benchmarking",
"redlining",
"contract",
"accuracy",
"92%",
"observability",
"dashboards",
"splunk",
"debugging"
],
text: "For an AI contract redlining agent on the ServiceNow engagement, Vishnu defined evaluation metrics and benchmarking pipelines in LangSmith across prompt variations to achieve >92% extraction accuracy. He also built ServiceNow and LangSmith observability dashboards and diagnosed production issues in Splunk."
},
{
id: "servicenow-mcp",
topic: "experience",
title: "MCP Servers and Claude Code Defect Triage",
keywords: [
"mcp",
"model context protocol",
"fastapi",
"typescript",
"python",
"claude code",
"defect",
"triage",
"developer tooling",
"40%",
"servicenow"
],
text: "Vishnu built custom Model Context Protocol (MCP) servers in FastAPI (Python) and TypeScript to operationalize tool-use across ServiceNow instances. He also engineered an automated defect-triage assistant integrated with Claude Code, reducing developer iteration cycles by ~40%."
},
{
id: "iopex-rag",
topic: "experience",
title: "Multimodal RAG Media-Planning Platform",
keywords: [
"rag",
"multimodal",
"qdrant",
"vector",
"hybrid search",
"re-ranking",
"cross-encoder",
"media planning",
"advertising",
"creative",
"50%",
"iopex"
],
text: "At iOPEX Technologies (Jun 2024 - Present), Vishnu built an enterprise AI media-planning platform using Multimodal RAG over 2+ years of advertising performance data. It uses Qdrant vector database, hybrid search, and cross-encoder re-ranking across ad copy and multimodal creative assets, cutting planning turnaround by 50%."
},
{
id: "iopex-elevaite",
topic: "experience",
title: "Elevaite Multi-Agent Framework and Backend APIs",
keywords: [
"elevaite",
"multi-agent",
"orchestration",
"framework",
"backend",
"microservices",
"rest api",
"fastapi",
"langchain",
"node.js",
"typescript",
"docker",
"schema validation"
],
text: "At iOPEX Technologies, Vishnu co-architected Elevaite, an internal multi-agent orchestration framework. He built backend microservices and REST APIs using FastAPI (Python), LangChain, Node.js, TypeScript, and Docker containers with automated schema validation."
},
{
id: "equifax",
topic: "experience",
title: "Equifax Model Monitoring Internship",
keywords: [
"equifax",
"intern",
"airflow",
"apache airflow",
"xgboost",
"200+",
"15 minutes",
"24 hours",
"anomaly",
"drift",
"arima",
"sarimax",
"time-series",
"model monitoring"
],
text: "From May 2023 to Aug 2023 in Atlanta, GA, Vishnu worked as a Data Science Intern on Equifax's Model Monitoring team. He deployed automated Apache Airflow pipelines across 200+ production gradient-boosted tree models (XGBoost), cutting anomaly flagging turnaround from 24 hours to 15 minutes, and used ARIMA and SARIMAX time-series analysis to diagnose model drift."
},
{
id: "oss-basalt",
topic: "open-source",
title: "Basalt Open-Source Inference PR #1372 (Merged)",
keywords: [
"basalt",
"open source",
"oss",
"pr",
"1372",
"merged",
"prometheus",
"blackwell",
"nvidia",
"inference",
"cache",
"expert",
"draft-position",
"memory"
],
text: "Vishnu contributed merged PR #1372 to jesdga95/basalt, a local AI inference engine optimized for NVIDIA Blackwell. Titled 'serve: expose conversation cache, expert, draft-position and memory figures in Prometheus', the PR exposes serving metrics for conversation cache, expert, draft-position, and memory figures in Prometheus."
},
{
id: "oss-vllm",
topic: "open-source",
title: "vLLM Open-Source Tool-Calling PR #72113 (Open)",
keywords: [
"vllm",
"open source",
"oss",
"pr",
"72113",
"tool calling",
"xlam",
"hunyuan_a13b",
"streaming",
"parser",
"bugfix",
"inference"
],
text: "Vishnu submitted PR #72113 (currently open) to vllm-project/vllm, the high-throughput LLM inference and serving engine. Titled '[Bugfix][Tool Calling] Scope xlam and hunyuan_a13b streaming arg parsing to current tool', it scopes streaming argument parsing in the xlam and hunyuan_a13b parsers to the active tool call."
},
{
id: "education",
topic: "education",
title: "Education and Graduate Teaching Assistant Role",
keywords: [
"education",
"degree",
"georgia tech",
"gatech",
"masters",
"ms",
"machine learning",
"ta",
"teaching assistant",
"cs 4400",
"database",
"ssn",
"anna university",
"chennai"
],
text: "Vishnu earned an M.S. in Computer Science with a Machine Learning specialization from Georgia Institute of Technology (Aug 2022 - May 2024, Atlanta, GA), where he was a Graduate Teaching Assistant for CS 4400: Database Systems. He completed his B.E. in Computer Science and Engineering at SSN College of Engineering (Anna University Affiliate, Aug 2018 - Jun 2022, Chennai, India)."
},
{
id: "project-hygenie",
topic: "projects",
title: "Hy-Genie (Hacklytics 2024 2nd Best Hack)",
keywords: [
"hy-genie",
"hygenie",
"hacklytics",
"hackathon",
"award",
"2nd",
"leap motion",
"hand",
"websockets",
"devfolio",
"project"
],
text: "In Feb 2024, Vishnu built Hy-Genie, which won 2nd Best Hack overall out of 200+ submissions at Hacklytics 2024. It is a real-time hand-movement tracking application built with a Leap Motion Controller, Python, ML, and WebSockets to check thorough hand-washing."
},
{
id: "projects-nlp",
topic: "projects",
title: "BabyBERTa Curriculum Learning and US Elections Tweet Analysis",
keywords: [
"babyberta",
"curriculum learning",
"bilstm",
"aoa",
"age-of-acquisition",
"surprisal",
"pretraining",
"elections",
"2020",
"tweets",
"tweepy",
"sqlite",
"firebase",
"sentiment",
"bot detection",
"project"
],
text: "From Sep 2023 to Dec 2023, Vishnu implemented a biLSTM-based child-directed training curriculum for BabyBERTa using Age-of-Acquisition (AoA) ordering and surprisal scores to improve pretraining data efficiency. In 2020, he built an Analysis of US Elections 2020 project that streamed live tweets via Tweepy into SQLite and Firebase with ML classifiers for political orientation, sentiment, and bot detection."
},
{
id: "skills-cert",
topic: "skills",
title: "Technical Stack and Anthropic Certification",
keywords: [
"skills",
"stack",
"tech",
"languages",
"certification",
"anthropic",
"claude",
"partner",
"python",
"typescript",
"sql",
"pytorch",
"langgraph",
"docker",
"helm",
"postgres",
"mongodb",
"bigquery"
],
text: "Vishnu holds the Anthropic Claude Partner Developer Certification. His technical stack includes Python, SQL, TypeScript, JavaScript, FastAPI, REST APIs, Node.js, Git, and CI/CD; Azure OpenAI, Anthropic Claude, LangGraph, LangChain, MCP, Prompt Engineering, Multimodal RAG, PyTorch, Scikit-learn, XGBoost, and ARIMA/SARIMAX; and LangSmith, Splunk, ServiceNow AI Agent Studio, Docker, Helm, Apache Airflow, Qdrant, PostgreSQL, MongoDB, and BigQuery."
},
{
id: "contact",
topic: "contact",
title: "Contact, Links, and Work Authorization",
keywords: [
"contact",
"email",
"github",
"linkedin",
"scholar",
"hire",
"location",
"san jose",
"citizen",
"sponsorship",
"authorization"
],
text: "Vishnu Krishnan is based in San Jose, CA and is a US citizen authorized to work in the United States without sponsorship. You can reach him on LinkedIn (linkedin.com/in/vishnukkrishnan) or find his work on GitHub (github.com/Vishnukk33) and Google Scholar."
}
];
export const SUGGESTED_QUESTIONS = [
"What have you contributed to vLLM and Basalt?",
"What did you build on the ServiceNow engagement and with MCP?",
"How did you cut Equifax anomaly flagging from 24 hours to 15 minutes?",
"What is your core AI/ML and backend stack?"
];
