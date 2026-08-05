import { Code2, Database, BrainCircuit, Cloud, Bot, ShieldCheck } from 'lucide-react';

export const PERSONAL_INFO = {
  name: "Mitesh Jadav",
  role: "AI Engineer · Conversational AI · Agentic AI",
  tagline: "I build agentic AI systems that ship to 90K+ enterprise users",
  description: "GenAI / Agentic AI Engineer with 5 years of experience designing, building, and deploying LLM-powered conversational, RAG, and multi-agent systems for global enterprise clients across the Energy, Healthcare, and Retail sectors.",
  email: "jadavmitesh.jd@gmail.com",
  phone: "+91-8156069327",
  location: "Gandhinagar, India",
  social: {
    linkedin: "https://linkedin.com/in/miteshjadavd/",
    github: "https://github.com/miteshjadav98",
    leetcode: "https://leetcode.com/Macmitek98/",
    scaler: "https://www.scaler.com/academy/profile/c30bf1e7244b"
  }
};

export const STATS = [
  { value: 5, suffix: "+", label: "Years building AI systems" },
  { value: 90, suffix: "K+", label: "Enterprise users served" },
  { value: 70, suffix: "%", label: "Faster incident resolution" },
  { value: 4, suffix: "", label: "Fortune-500 clients" },
];

export const MARQUEE_TECH = [
  "LangGraph", "LangChain", "Azure OpenAI", "MCP", "RAG", "FAISS", "FastAPI",
  "Python", "NestJS", "TypeScript", "Node.js", "Terraform", "Azure", "Redis",
  "MongoDB Atlas", "PostgreSQL", "Docker", "GitHub Actions",
];

export const PROJECTS = [
  {
    id: 1,
    title: "SuperBot — Multi-Agent AI Platform",
    description: "A multi-agent AI platform where a planner decomposes each request into a task DAG, runs independent agents in parallel, and merges the results into one answer. Six specialized agents — RAG PDF Chatbot, Wedding Planner, human-in-the-loop Email Agent, Personal Assistant, Personal Chef, Movie Recommender — share one cross-agent memory, scoped per user.",
    highlights: [
      "Planner–executor orchestration: a single LLM call emits a bounded, inspectable task DAG; independent agents fan out in parallel via LangGraph and get merged into one reply",
      "Cross-agent long-term memory (Mongo-backed) shared by all 6 agents, scoped per authenticated user — tell one agent something, another recalls it",
      "Human-in-the-loop approval gates any destructive tool call (e.g. sending an email) by design — declarative, not an afterthought",
      "RAG PDF chatbot with per-user document isolation over MongoDB Atlas Vector Search; MCP tool servers and a 5-provider LLM factory, both config-driven with no code changes",
    ],
    tech: ["LangGraph", "FastAPI", "Next.js", "MCP", "Azure OpenAI", "MongoDB Atlas", "LangSmith"],
    demoUrl: "https://aibot.miteklabs.tech",
    githubUrl: "https://github.com/miteshjadav98/SuperAIBot",
    flagship: true
  },
  {
    id: 2,
    title: "AI KhataBook — CRM with Voice AI",
    description: "A multi-tenant CRM SaaS for Indian shopkeepers — customers, suppliers, inventory, invoicing — paired with a multilingual AI Voice Copilot that answers business questions in Hindi, Gujarati, or English.",
    highlights: [
      "Conversational reporting layer with Python + LangChain over Azure OpenAI for invoice & transaction Q&A",
      "JWT auth + Redis caching improving system response times by ~40%",
    ],
    tech: ["NestJS", "PostgreSQL", "LangChain", "Sarvam AI", "Next.js", "Redis", "JWT"],
    demoUrl: "https://app.miteklabs.tech",
    githubUrl: "https://github.com/miteshjadav98/AIKhataBookAssistant"
  },
  {
    id: 3,
    title: "E-Commerce Microservices",
    description: "A microservices platform (4+ services) for user management, catalogs, and payments — RazorPay, OAuth 2.0, Elasticsearch search, Redis caching, and Kafka event-driven notifications.",
    highlights: [],
    tech: ["Java", "Spring Boot", "Kafka", "MySQL", "Elasticsearch", "Redis"],
    demoUrl: "#",
    githubUrl: "https://github.com/miteshjadav98/"
  }
];

export const SKILLS = [
  {
    category: "Generative AI & Agentic Systems",
    icon: BrainCircuit,
    featured: true,
    items: ["Azure OpenAI (GPT-4.1, GPT-5.4)", "LangChain", "LangGraph", "MCP", "Multi-Agent Orchestration", "Prompt Engineering", "AI Evaluation", "AI Architecture Design"]
  },
  {
    category: "RAG & Retrieval",
    icon: Database,
    items: ["RAG Architecture", "FAISS", "Azure Text Embeddings", "Sentence Transformers", "Semantic Search", "Vector DBs", "Chunking & Ingestion Pipelines"]
  },
  {
    category: "Conversational AI",
    icon: Bot,
    items: ["MS Bot Framework", "LUIS", "QnA Maker", "Azure Cognitive Services", "Genesys", "Nexthink", "ServiceNow", "BMC Remedy", "ITIL/ITSM Automation"]
  },
  {
    category: "Languages & Frameworks",
    icon: Code2,
    items: ["Python", "FastAPI", "TypeScript", "Node.js", "NestJS", "Express.js", "Java", "Spring Boot", "REST APIs", "Microservices"]
  },
  {
    category: "Cloud, DevOps & Data",
    icon: Cloud,
    items: ["Azure (App Service, Cosmos DB, Functions)", "AWS", "Terraform", "Docker", "Azure DevOps", "GitHub Actions", "CI/CD", "Redis", "MongoDB", "PostgreSQL"]
  },
  {
    category: "Security & Integrations",
    icon: ShieldCheck,
    items: ["JWT", "OAuth 2.0", "Azure AD SSO", "WebSockets", "Smart Card API", "MS Teams Channel"]
  }
];

export const EXPERIENCE = {
  company: "Tata Consultancy Services",
  role: "Senior Backend & AI Engineer",
  duration: "Jul 2021 – Present",
  summary: "Delivered AI / GenAI chatbot solutions across four Fortune-500 client engagements — leading architecture, development, and production deployment on Azure.",
  engagements: [
    {
      id: 1,
      name: "ITChat",
      client: "Global Energy Enterprise",
      region: "Fortune 100 · USA",
      period: "2025 – Present",
      accent: "teal",
      tags: ["LangGraph", "Azure OpenAI", "FAISS", "NestJS", "FastAPI"],
      highlights: [
        "Leading an Agentic AI chatbot serving 90K+ enterprise users for ITSM on ServiceNow — NestJS core with Python/FastAPI microservices for the agentic layer.",
        "Architected a LangGraph multi-agent tool flow: KB search, ticket create/check, and remote remediation from one conversational interface.",
        "RAG over ServiceNow KB with Azure OpenAI embeddings + FAISS, cutting manual KB lookups by ~60%.",
        "Built a self-improving Learning Dashboard that turns resolved incidents into LLM-generated KB articles via human-in-the-loop review.",
        "Nexthink remote actions enable self-healing for common L1 incidents directly from chat.",
      ]
    },
    {
      id: 2,
      name: "Sam Chatbot",
      client: "Royal Dutch Shell",
      region: "Fortune 100 · Europe",
      period: "2023 – 2025",
      accent: "indigo",
      tags: ["Node.js", "LUIS", "Genesys", "Terraform", "Cosmos DB"],
      highlights: [
        "Built and scaled an ITSM virtual assistant for enterprise employees — tickets, status tracking, KB lookup, and password reset via ServiceNow.",
        "LUIS + Azure Cognitive Services intent classification contributed to a 30–40% rise in CSAT.",
        "Genesys Live Chat integration with ServiceNow + BMC Remedy automation cut average resolution time by 70%.",
        "Smart Card API self-service password reset eliminated a high-volume L1 ticket category.",
        "Azure OpenAI + Agentic AI POC became the blueprint for the next-gen agentic bot rollout.",
      ]
    },
    {
      id: 3,
      name: "Voice Bot & ITSM Chatbot",
      client: "Insurance & Consumer Goods",
      region: "Fortune 500",
      period: "2022 – 2023",
      accent: "amber",
      tags: ["Azure Cognitive Services", "Speech-to-Text", "IVR", "ServiceNow"],
      highlights: [
        "Built a voice bot for a multinational insurance & financial-services provider — policy and ITSM queries via speech-to-text / text-to-speech pipelines over Azure Cognitive Services and telephony / IVR.",
        "Delivered an ITSM chatbot for a global consumer-goods manufacturer, automating ticket creation and KB lookups over ServiceNow and reducing L1 support load.",
      ]
    },
    {
      id: 4,
      name: "ITSM Chatbot",
      client: "Walgreens Boots Alliance",
      region: "Fortune 100 · USA",
      period: "2021 – 2023",
      accent: "sky",
      tags: ["Bot Framework", "MS Teams", "BMC Remedy", "Spring Security"],
      highlights: [
        "Delivered a Microsoft Bot Framework ITSM chatbot on MS Teams and an Angular web interface for global users.",
        "VIP / normal-user routing queues ensured priority handling for executives with balanced general load.",
        "BMC Remedy KB search + ticketing automation reduced manual agent effort by ~35%.",
        "Secured bot APIs with Java + Spring Security and Azure AD OAuth SSO.",
      ]
    }
  ]
};

export const EDUCATION = [
  {
    id: 1,
    institution: "Adani University",
    degree: "B.E. — Information & Communication Technology",
    year: "2017 – 2021",
    score: "9.45 / 10 CGPA"
  }
];

export const ACHIEVEMENTS = [
  {
    id: 3,
    title: "AWS Certified Cloud Practitioner",
    description: "Industry-recognized cloud certification",
    achievement: "View Certificate",
    year: "Certified",
    url: "https://www.credly.com/badges/0a545562-7e19-4107-80f0-a096ab183819"
  },
  {
    id: 6,
    title: "Microsoft Certified: Azure Fundamentals",
    description: "Core Azure cloud services, security, and pricing",
    achievement: "View Certificate",
    year: "Certified",
    url: "https://learn.microsoft.com/api/credentials/share/en-us/Miteshjadav-6698/B1EF8313101AE597?sharingId=47FAEDDA843C36A9"
  },
  {
    id: 4,
    title: "LangGraph Essentials — LangChain Academy",
    description: "Building stateful, multi-agent LLM applications",
    achievement: "View Certificate",
    year: "2026",
    url: "https://academy.langchain.com/certificates/wz17pdi6ag"
  },
  {
    id: 7,
    title: "Foundation: Introduction to LangGraph (Python)",
    description: "In-depth foundations course on building production LangGraph agents",
    achievement: "View Certificate",
    year: "2026",
    url: "https://academy.langchain.com/certificates/1tocpedmqc"
  },
  {
    id: 5,
    title: "Introduction to LangChain (Python)",
    description: "LLM apps with chains, tools, and agents",
    achievement: "View Certificate",
    year: "2026",
    url: "https://academy.langchain.com/certificates/uvsbprvnoz"
  },
  {
    id: 2,
    title: "TCS On-the-Spot / Team Awards",
    description: "Chatbot migration, Real-Time Translation rollout & Sam Chatbot delivery",
    achievement: "2022 · 2024 · 2025",
    year: "TCS"
  },
  {
    id: 1,
    title: "Academic Excellence",
    description: "B.E. in ICT, Adani University",
    achievement: "9.45 CGPA",
    year: "2021"
  }
];
