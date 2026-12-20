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
  sources: [["Resume summary (PDF)", profile.resume]],
};
