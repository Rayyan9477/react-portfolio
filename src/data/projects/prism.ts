import { profile } from "../profile.ts";
import type { WorkProject } from "./types.ts";

export const prism: WorkProject = {
  slug: "prism",
  name: "Prism",
  group: "enterprise",
  domain: "Financial analytics",
  status: "Private enterprise work",
  provenanceType: "synthetic",
  contextLabel: "AI Engineer · Nobility RCM",
  description:
    "An analyst workflow that calculates metrics from governed data and uses a model to explain the results with traceable sources.",
  motif: "ledger",
  proof: "Trace a number into the narrative",
  proofLabel: "Synthetic example",
  evidence: { kind: "lineage-trace" },
  context:
    "Recurring financial questions often produce a spreadsheet, a number, and a separate explanation. When the number is challenged, the analyst needs to recover which data and calculation produced it.",
  decision:
    "Deterministic calculations are separated from LLM reasoning. This lets a reviewer check a metric independently before considering the narrative.",
  implementation:
    "I built Text-to-SQL-grounded retrieval and capability-aware MCP tool routing connecting models to governed financial data, paired with structured outputs, provenance tracking, evaluation gates, and human review.",
  result:
    "Reduced recurring team financial analysis from hours to minutes at Nobility RCM. The baseline and measurement methodology are private.",
  boundary:
    "The example uses fictional invoice counts and contains no client data. The Resume summary (PDF) records the project scope and outcome.",
  stack: ["Agentic RAG", "SQL", "MCP", "Evaluation"],
  sources: [["Resume summary (PDF)", profile.resume]],
};
