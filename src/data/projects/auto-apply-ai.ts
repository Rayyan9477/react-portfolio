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
  proof: "Simulated application run sheet",
  proofLabel: "Illustrative run · fictional listing",
  evidence: { kind: "run-sheet" },
  context:
    "Finding a relevant role, matching it to an existing resume, and preparing an application involve different kinds of work. A useful system needs to preserve the distinction between a match, a draft, and a verified submission.",
  decision:
    "Represent run mode and application status separately. A simulated run stays simulated even if it completes every step in the preview. Human-intervention states can be surfaced when the browser workflow needs a person.",
  implementation:
    "I built a browser-use agent workflow combining job discovery, semantic resume matching, ATS scoring, and tailored draft generation, orchestrated with Browser Use, Playwright, LiteLLM and Bedrock routing, FAISS retrieval, Redis queues, WebSocket streaming, and CAPTCHA/2FA handoff.",
  result:
    "Run mode and application status stay separated by default, backed by simulation defaults and unit tests for human-intervention behavior in the public repository.",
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
