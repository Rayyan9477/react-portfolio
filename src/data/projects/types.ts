export const workGroups = {
  products: "AI products & automation",
  enterprise: "Enterprise workflows & documents",
  models: "Models & ML infrastructure",
};

export type ProvenanceType = "published" | "synthetic" | "illustrative";

export type ProjectStatus =
  | "Open source"
  | "Public repository"
  | "Published model"
  | "Private enterprise work";

export type Step = { label: string; value: string; detail: string };

export type Evidence =
  | { kind: "lineage-trace" }
  | { kind: "escalation-gate" }
  | { kind: "run-sheet" }
  | {
      kind: "document";
      lines: (Step & { region: "header" | "date" | "total" })[];
    }
  | { kind: "inventory"; facts: [string, string][] }
  | { kind: "forecast" }
  | { kind: "contract" }
  | { kind: "architecture-map" };

export type WorkProject = {
  slug: string;
  name: string;
  group: keyof typeof workGroups;
  domain: string;
  status: ProjectStatus;
  provenanceType: ProvenanceType;
  contextLabel: string;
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

export const workPath = (slug: string) => `/work/${slug}/`;
