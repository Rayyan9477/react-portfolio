import { medCodexEfficiency, profile } from "../profile.ts";
import type { WorkProject } from "./types.ts";

export const medcodex: WorkProject = {
  slug: "medcodex",
  name: "MedCodex",
  group: "enterprise",
  domain: "Medical coding",
  status: "Private enterprise work",
  provenanceType: "synthetic",
  contextLabel: "AI Engineer · Nobility RCM",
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
  sources: [["Resume summary (PDF)", profile.resume]],
};
