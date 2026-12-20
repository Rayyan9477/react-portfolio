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
  proof: "Insufficient-support escalation path",
  proofLabel: "Synthetic example",
  evidence: { kind: "escalation-gate" },
  context:
    "Medical coders need enough detail to verify a proposed code against the clinical record and the applicable reference. Missing evidence should remain visible during review.",
  decision:
    "Separate context extraction, candidate generation, and consistency checks. The workflow can retry a step or escalate when available context cannot support a candidate.",
  implementation:
    "I built a LangGraph multi-agent workflow proposing ICD-10-CM, CPT, and HCPCS candidates validated against available references, with provider-agnostic routing, PHI masking, structured outputs, AI observability, and audit trail compliance.",
  result: `Improved medical-coding workflow efficiency by approximately ${medCodexEfficiency} at Nobility RCM, shifting the team from manual drafting to reviewing and refining AI-generated candidates. The measurement scope and method are private.`,
  boundary: `The note is fictional and contains no patient records. Clinical correctness is outside the scope of this synthetic example; the ~${medCodexEfficiency} metric in Engineering describes workflow efficiency only.`,
  stack: ["LangGraph", "Structured outputs", "AI observability"],
  sources: [["Resume summary (PDF)", profile.resume]],
};
