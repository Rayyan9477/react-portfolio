import type { WorkProject } from "./types.ts";

const veridocRepo =
  "https://github.com/Rayyan9477/Agentic-Document-Extraction-PDF";

export const veridoc: WorkProject = {
  slug: "veridoc",
  name: "Veridoc",
  group: "enterprise",
  domain: "Document intelligence",
  status: "Open source",
  provenanceType: "synthetic",
  contextLabel: "Open source",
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
    ["Product overview", `${veridocRepo}/blob/main/docs/PRODUCT_OVERVIEW.md`],
    ["Implementation status", `${veridocRepo}/blob/main/docs/STATUS.md`],
  ],
};
