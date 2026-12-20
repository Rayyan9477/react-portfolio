// Source of truth: Rayyan_Ahmed_AI_Engineer_Resume.docx, November 2026.
const experience = "2+ years";

export const profile = {
  name: "Rayyan Ahmed",
  title: "Generative AI Engineer",
  email: "rayyanahmed265@yahoo.com",
  location: "Islamabad, Pakistan",
  site: "https://rayyan-portfolio-mu.vercel.app/",
  resume: "/Rayyan_Ahmed_AI_Engineer_Resume.pdf",
  github: "https://github.com/Rayyan9477",
  linkedin: "https://www.linkedin.com/in/rayyan-ahmed9477/",
  experience,
  about: [
    `I’m a Generative AI Engineer with ${experience} of experience translating business requirements into working systems. My work spans healthcare, mental health, revenue cycle management, medical coding, financial analytics, document intelligence, and browser automation.`,
    "I design retrieval and data flows, orchestrate agents and tools, integrate cloud and local models, and implement the APIs, evaluation, and human review that make a workflow useful and auditable.",
  ],
};

export const recognition = {
  place: "Third prize",
  title: "Qwen-Image LoRA Training Competition",
  details:
    "1.7 GB LoRA · 12,000+ images · 40 categories · single-GPU training.",
};

export const education = {
  degree: "BS Software Engineering",
  school: "FAST NUCES Islamabad",
  date: "Aug 2022 — Jun 2026",
  location: "Islamabad, Pakistan",
};

export const medCodexEfficiency = "40%";
export const currentRole = {
  title: "AI Engineer",
  company: "Nobility RCM",
  location: "Islamabad, Pakistan",
  date: "Mar 2025 — Present",
  bullets: [
    "Design and deliver Generative AI systems for healthcare and RCM: financial analytics, medical coding, grounded question answering, document intelligence, and browser automation.",
    "Architect LangGraph and MCP workflows with agent state, tool calling, hybrid retrieval, retry logic, evaluation gates, and human review; connect them to governed billing and financial data through FastAPI.",
    "Engineer cloud and local inference paths with context engineering, provider-aware routing, PHI-aware controls, provenance, and deterministic calculations.",
  ],
};

export const roles = [
  currentRole,
  {
    title: "Data Analyst",
    company: "OZIBOOK Tech Solutions",
    location: "Remote, India",
    date: "Oct 2024 — Jan 2025",
    bullets: [
      "Built preprocessing, schema-validation, class-balancing, and feature-engineering pipelines for claim-anomaly modeling; benchmarked Random Forest, XGBoost, and Logistic Regression to support model selection.",
    ],
  },
  {
    title: "Data Scientist (Machine Learning)",
    company: "Digital Empowerment Networks",
    location: "Islamabad, Pakistan",
    date: "Jul — Sep 2024",
    bullets: [
      "Developed and tuned business-KPI forecasting models with Pandas, NumPy, and scikit-learn, improving repeatability through structured feature pipelines, evaluation, and hyperparameter tuning.",
    ],
  },
];
export const skills = [
  {
    title: "Agentic systems",
    description: "From business requirements to coordinated agents and tools.",
    items: [
      "Harness Engineering",
      "LangGraph",
      "LangChain",
      "MCP servers",
      "Tool / function calling",
      "Structured outputs",
      "Deep Agents",
      "Context engineering",
    ],
  },
  {
    title: "Retrieval & evaluation",
    description: "Grounded answers with validation and human review.",
    items: [
      "RAG",
      "BM25 + FAISS",
      "Embeddings",
      "Semantic search",
      "Grounding",
      "LLM evaluation",
      "Guardrails",
      "Provenance",
      "Human-in-the-loop",
    ],
  },
  {
    title: "Models & inference",
    description: "Cloud and local model integration, training, and serving.",
    items: [
      "PyTorch",
      "Transformers",
      "Hugging Face",
      "VLMs / multimodal AI",
      "LoRA / QLoRA / PEFT",
      "Quantization",
      "llama.cpp",
      "vLLM",
      "LiteLLM",
      "AWS Bedrock",
    ],
  },
  {
    title: "Delivery & operations",
    description: "APIs, data flows, observability, and deployment.",
    items: [
      "Python",
      "SQL",
      "TypeScript",
      "FastAPI",
      "Redis / Celery",
      "SSE / WebSockets",
      "PostgreSQL",
      "Docker / Kubernetes",
      "CI/CD",
      "Langfuse",
      "PostHog",
      "Playwright / Browser Use",
    ],
  },
];
