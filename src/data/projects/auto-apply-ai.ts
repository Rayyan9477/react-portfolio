import type { WorkProject } from "./types.ts";

const git = "https://github.com/Rayyan9477";

export const autoApplyAi: WorkProject = {
  slug: "auto-apply-ai",
  name: "Auto Apply AI",
  group: "products",
  domain: "Browser automation",
  status: "Public repository",
  provenanceType: "illustrative",
  contextLabel: "Public repository",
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
};
