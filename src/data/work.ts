import { medCodexEfficiency, profile } from "./profile.ts";

export const workGroups = {
  products: "AI products & automation",
  enterprise: "Enterprise workflows & documents",
  models: "Models & ML infrastructure",
};

type Step = { label: string; value: string; detail: string };
type Evidence =
  | { kind: "sequence"; steps: Step[] }
  | {
      kind: "document";
      lines: (Step & { region: "header" | "date" | "total" })[];
    }
  | { kind: "inventory"; facts: [string, string][] }
  | { kind: "forecast" }
  | { kind: "contract" };

export type WorkProject = {
  slug: string;
  name: string;
  group: keyof typeof workGroups;
  domain: string;
  status: string;
  description: string;
  motif:
    | "mobile"
    | "run"
    | "ledger"
    | "review"
    | "page"
    | "chart"
    | "model"
    | "contract";
  proof: string;
  proofLabel: string;
  evidence: Evidence;
  context: string;
  decision: string;
  implementation: string;
  result: string;
  boundary: string;
  stack: string[];
  sources: [string, string][];
};

const git = "https://github.com/Rayyan9477";
const veridoc = `${git}/Agentic-Document-Extraction-PDF`;

export const workProjects: WorkProject[] = [
  {
    slug: "solace-ai",
    name: "Solace AI",
    group: "products",
    domain: "Mental wellbeing",
    status: "Public project",
    description:
      "A mental-wellbeing platform and mobile experience for checking in, reflecting, and journaling.",
    motif: "mobile",
    proof: "From check-in to reflection",
    proofLabel: "Illustrative mobile flow",
    evidence: {
      kind: "sequence",
      steps: [
        {
          label: "Check in",
          value: "Choose a mood",
          detail:
            "The mobile project documents a dedicated mood surface. This example uses a fictional check-in.",
        },
        {
          label: "Reflect",
          value: "Look back on a check-in",
          detail:
            "The dashboard and mood screens are separate parts of the navigation. This example illustrates the journey between them.",
        },
        {
          label: "Journal",
          value: "Write a private reflection",
          detail:
            "The mobile repository documents a dedicated Journal screen. This preview stores no entries.",
        },
      ],
    },
    context:
      "Someone opening a wellbeing app may want to record how they feel, write a few lines, or return to a previous entry. Solace puts those actions in a mobile experience alongside a separately documented service platform.",
    decision:
      "Give mood, journal, and chat distinct places in the app. The route a person takes to log a mood should be as direct as the route to revisit it later.",
    implementation:
      "The React Native project documents sign-in and onboarding followed by Dashboard, Mood, Chat, Journal, and Profile. The platform repository separately describes service boundaries, storage and privacy considerations, and testing. The two repositories document different layers of the project.",
    result:
      "The mobile repository provides a high-fidelity implementation of the navigation and screens. Several screens use sample data or have different levels of integration, as documented in the repository.",
    boundary:
      "The walkthrough uses fictional content and has no backend connection. Solace sits in the wellbeing space. The portfolio describes its engineering and makes no claim about clinical efficacy.",
    stack: ["React Native", "TypeScript", "Service architecture"],
    sources: [
      ["Platform repository", `${git}/Solace-AI`],
      ["Mobile repository", `${git}/Solace-AI-Mobile`],
    ],
  },
  {
    slug: "auto-apply-ai",
    name: "Auto Apply AI",
    group: "products",
    domain: "Browser automation",
    status: "Public repository",
    description:
      "Job discovery, tailored application documents, and a browser workflow that distinguishes simulated runs from real submissions.",
    motif: "run",
    proof: "An application run, step by step",
    proofLabel: "Illustrative run · fictional listing",
    evidence: {
      kind: "sequence",
      steps: [
        {
          label: "Discover",
          value: "Data Engineer · Sample Studio",
          detail:
            "A fictional listing enters the workflow with a title and role requirements.",
        },
        {
          label: "Tailor",
          value: "Draft ready for inspection",
          detail:
            "The workflow compares the candidate’s experience with the listing and prepares draft application documents.",
        },
        {
          label: "Review",
          value: "Review checkpoint",
          detail:
            "The repository documents human-intervention states. This illustrative run stops here for inspection before continuing in simulation mode.",
        },
        {
          label: "Simulated result",
          value: "Status: simulated",
          detail:
            "No application was submitted. The documented default with live mode off records a simulated outcome separately from an application.",
        },
      ],
    },
    context:
      "Finding a relevant role, matching it to an existing résumé, and preparing an application involve different kinds of work. A useful system needs to preserve the distinction between a match, a draft, and a verified submission.",
    decision:
      "Represent run mode and application status separately. A simulated run stays simulated even if it completes every step in the preview. Human-intervention states can be surfaced when the browser workflow needs a person.",
    implementation:
      "The project combines discovery, semantic résumé matching, ATS scoring, and tailored document generation. Browser Use and Playwright handle browser actions alongside model routing, a Redis queue, and streamed run updates.",
    result:
      "The public repository documents simulation defaults and unit tests for human-intervention behavior. The run sheet mirrors those boundaries with a fictional job and draft.",
    boundary:
      "This portfolio walkthrough runs in the page. It visits no job board, sends no material, and makes no claim about live application success.",
    stack: ["Browser Use", "Playwright", "LiteLLM", "Redis"],
    sources: [
      [
        "Repository and run modes",
        `${git}/AutoApply-AI-Agentic-Browser-Automation-for-Job-Search`,
      ],
    ],
  },
  {
    slug: "prism",
    name: "Prism",
    group: "enterprise",
    domain: "Financial analytics",
    status: "Private enterprise work",
    description:
      "An analyst workflow that calculates metrics from governed data and uses a model to explain the results with traceable sources.",
    motif: "ledger",
    proof: "Trace a number into the narrative",
    proofLabel: "Synthetic example",
    evidence: {
      kind: "sequence",
      steps: [
        {
          label: "Input",
          value: "120 invoices · 6 late",
          detail:
            "Two fictional counts from an example reporting period. An analyst checks the period and filters before trusting a comparison.",
        },
        {
          label: "Calculation",
          value: "6 ÷ 120 = 5%",
          detail:
            "The calculation is deterministic. The numerator and denominator remain visible beside the result.",
        },
        {
          label: "Narrative",
          value: "5% of invoices were late",
          detail:
            "The explanation carries forward the metric and the reporting context. A reviewer can trace the sentence to both inputs.",
        },
      ],
    },
    context:
      "Recurring financial questions often produce a spreadsheet, a number, and a separate explanation. When the number is challenged, the analyst needs to recover which data and calculation produced it.",
    decision:
      "Deterministic calculations are separated from LLM reasoning. This lets a reviewer check a metric independently before considering the narrative.",
    implementation:
      "Text-to-SQL-grounded retrieval and capability-aware tool routing connect the model to governed data. Structured outputs, provenance, evaluation gates, and human review support the reporting workflow.",
    result:
      "My résumé reports that recurring team analysis went from hours to minutes. The baseline and measurement methodology are private.",
    boundary:
      "The example uses fictional invoice counts. The résumé provides the project description and reported outcome.",
    stack: ["Agentic RAG", "SQL", "MCP", "Evaluation"],
    sources: [["Résumé summary (PDF)", profile.resume]],
  },
  {
    slug: "medcodex",
    name: "MedCodex",
    group: "enterprise",
    domain: "Medical coding",
    status: "Private enterprise work",
    description:
      "A review workflow that turns clinical context into coding candidates and escalates cases with insufficient support.",
    motif: "review",
    proof: "When a candidate needs review",
    proofLabel: "Synthetic example",
    evidence: {
      kind: "sequence",
      steps: [
        {
          label: "Extract context",
          value: "“Follow-up visit. Procedure details unavailable.”",
          detail:
            "This fictional note contains a visit description and leaves the procedure unspecified.",
        },
        {
          label: "Check support",
          value: "Missing documentation",
          detail:
            "The example surfaces the gap before a candidate can advance. A reviewer needs the missing detail to assess it.",
        },
        {
          label: "Escalate",
          value: "Reviewer input needed",
          detail:
            "The unresolved item stays visible for human review. The example produces no billing code.",
        },
      ],
    },
    context:
      "Medical coders need enough detail to verify a proposed code against the clinical record and the applicable reference. Missing evidence should remain visible during review.",
    decision:
      "Separate context extraction, candidate generation, and consistency checks. The workflow can retry a step or escalate when available context cannot support a candidate.",
    implementation:
      "A LangGraph workflow proposes ICD-10-CM, CPT, and HCPCS candidates and checks them against available references. Provider-agnostic routing, PHI masking, structured outputs, and audit trails support the review process.",
    result: `My résumé reports an approximately ${medCodexEfficiency} efficiency improvement for the medical-coding workflow. The measurement scope and method are private.`,
    boundary:
      "The note is fictional and contains no patient records. The reported figure describes workflow efficiency. Clinical correctness was outside the scope of this portfolio example.",
    stack: ["LangGraph", "Structured outputs", "AI observability"],
    sources: [["Résumé summary (PDF)", profile.resume]],
  },
  {
    slug: "veridoc",
    name: "Veridoc",
    group: "enterprise",
    domain: "Document intelligence",
    status: "Open source",
    description:
      "PDF extraction that lets a reviewer trace each structured field back to the area of the source page it came from.",
    motif: "page",
    proof: "Follow the field back to the page",
    proofLabel: "Synthetic invoice",
    evidence: {
      kind: "document",
      lines: [
        {
          label: "Invoice number",
          region: "header",
          value: "INV-1042",
          detail: "Top left · Page 1 · Header block",
        },
        {
          label: "Issue date",
          region: "date",
          value: "12 October 2026",
          detail: "Top right · Page 1 · Date block",
        },
        {
          label: "Invoice total",
          region: "total",
          value: "$248.00",
          detail: "Bottom right · Page 1 · Total block",
        },
      ],
    },
    context:
      "Exporting a PDF to structured data helps downstream systems. It can also strip away the visual context a reviewer needs to distinguish a subtotal from the final amount.",
    decision:
      "Give a reviewer a path from an extracted field to its source page and bounding box. The reviewer can then check the field in context before exporting it.",
    implementation:
      "The project documentation describes a Source View, dual vision-language model reconciliation, validation, confidence signals, and structured exports. The repository status page distinguishes working development features from flag-gated and planned work.",
    result:
      "The public specification shows how a field, its validation state, and the source region fit together. This synthetic invoice illustrates the review interaction.",
    boundary:
      "The highlighted regions belong to a fictional invoice created for this portfolio. They illustrate provenance and are independent of the project’s extraction accuracy.",
    stack: [
      "Vision-language models",
      "PDF parsing",
      "Bounding boxes",
      "Validation",
    ],
    sources: [
      ["Product overview", `${veridoc}/blob/main/docs/PRODUCT_OVERVIEW.md`],
      ["Implementation status", `${veridoc}/blob/main/docs/STATUS.md`],
    ],
  },
  {
    slug: "usd-volatility-forecasting",
    name: "USD Volatility Forecasting MLOps",
    group: "models",
    domain: "Forecasting operations",
    status: "Open source",
    description:
      "A reproducible pipeline for modeling EUR/USD volatility and tracking the input distribution after deployment.",
    motif: "chart",
    proof: "What a drift signal looks like",
    proofLabel: "Synthetic monitoring series",
    evidence: { kind: "forecast" },
    context:
      "A forecast is only one part of a working ML pipeline. Someone operating it later needs to know how it was trained and whether the input data still resembles the data used to validate it.",
    decision:
      "Use time-ordered validation and keep training artifacts versioned. Track drift separately from prediction errors so an operator can investigate changes in inputs before interpreting model performance.",
    implementation:
      "The repository documents EUR/USD data preparation, volatility features, XGBoost with time-series splits, and a FastAPI serving layer. MLflow and DVC support versioning, Airflow schedules jobs, and Prometheus and Grafana surface operational signals.",
    result:
      "The local stack demonstrates a broader workflow from training to observability. The documented hosted setup exposes a smaller subset of that stack.",
    boundary:
      "The chart uses invented drift scores. It demonstrates how a recent window can cross an illustrative threshold. It provides no historical result, model performance estimate, or trading signal.",
    stack: ["XGBoost", "MLflow", "DVC", "Airflow", "FastAPI"],
    sources: [
      ["Pipeline repository", `${git}/MLOps-Pipeline-for-USD-Forecasting`],
    ],
  },
  {
    slug: "qwen-image-lora",
    name: "Qwen-Image LoRA",
    group: "models",
    domain: "Image model training",
    status: "Published model",
    description:
      "A single-GPU LoRA for advertising and product imagery, with public weights, a dataset, and output comparisons.",
    motif: "model",
    proof: "Inside the training run",
    proofLabel: "From the published model card",
    evidence: {
      kind: "inventory",
      facts: [
        ["Training examples", "12,917"],
        ["Image categories", "40"],
        ["Training resolutions", "512 → 768"],
        ["Hardware", "1 × RTX 3090"],
        ["Adapter", "1.7 GB"],
        ["Base model", "Qwen-Image-2512"],
      ],
    },
    context:
      "Advertising images need more than plausible objects. Composition, light, and consistency across product categories matter when comparing a fine-tune against the base model.",
    decision:
      "Train composition at 512 px, then move to 768 px for detail. Caching text encodings let me unload the encoder during training and reserve GPU memory for the model and adapter.",
    implementation:
      "The published dataset covers 40 categories of advertising and product photography. The model card records roughly 63 hours at 512 px and 17 hours at 768 px. It also documents a deployment lesson from this run: quantized inference garbled output from the trained DoRA adapter, so the published examples use full bf16 precision.",
    result:
      "The project earned third prize in the Qwen-Image LoRA Training Competition. The archived leaderboard screenshot shows the placement.",
    boundary:
      "The numbers describe the training run. The linked model card provides actual output comparisons so readers can judge the examples directly.",
    stack: ["Qwen-Image-2512", "LoRA", "Hugging Face", "Diffusion"],
    sources: [
      [
        "Model card and output comparisons",
        "https://huggingface.co/RayyanAhmed9477/qwen-image-2512-lora-advertisement#showcase-gallery",
      ],
      [
        "Dataset card",
        "https://huggingface.co/datasets/RayyanAhmed9477/pexels-advertisement-photography",
      ],
      [
        "Archived leaderboard screenshot",
        `${git}/Rayyan9477/blob/main/assets/achievements/qwen-image-third-prize-leaderboard.png`,
      ],
    ],
  },
  {
    slug: "linkedin-mcp",
    name: "LinkedIn MCP",
    group: "products",
    domain: "Tool integration",
    status: "Open source",
    description:
      "An MCP integration that exposes job discovery and related LinkedIn data through structured tools.",
    motif: "contract",
    proof: "A job-search tool call at a glance",
    proofLabel: "Illustrative request and response",
    evidence: { kind: "contract" },
    context:
      "A client asking a tool for job listings needs a predictable result it can inspect, summarize, and pass into another task. A browser page or an unstructured response makes that harder.",
    decision:
      "Expose named tools with explicit inputs and structured results. This case focuses on the discovery side of the MCP server. Auto Apply AI adds a separate browser workflow that prepares and tracks application runs.",
    implementation:
      "The public project documents the search_jobs tool and its parameters. The request uses the documented tool and input names. The response is simplified and uses a fictional listing.",
    result:
      "The repository gives readers the implemented tool interfaces. The portfolio example makes the request/response boundary readable without connecting a client.",
    boundary:
      "The displayed call and result are fictional. They contain no authentic account data, request no credentials, and make no network calls.",
    stack: ["Model Context Protocol", "Python", "Structured tools"],
    sources: [["MCP repository", `${git}/linkedin_mcp`]],
  },
];

export const workPath = (slug: string) => `/work/${slug}/`;
