import type { WorkProject } from "./types.ts";

const git = "https://github.com/Rayyan9477";

export const linkedinMcp: WorkProject = {
  slug: "linkedin-mcp",
  name: "LinkedIn MCP",
  group: "products",
  domain: "Tool integration",
  status: "Open source",
  provenanceType: "illustrative",
  contextLabel: "Open source",
  description:
    "An MCP server exposing structured LinkedIn job discovery through explicit tool schemas.",
  motif: "contract",
  proof: "Job-search MCP tool call",
  proofLabel: "Illustrative request and response",
  evidence: { kind: "contract" },
  context:
    "A client asking a tool for job listings needs a predictable result it can inspect, summarize, and pass into another task. A browser page or an unstructured response makes that harder.",
  decision:
    "Expose named tools with explicit inputs and structured results. This case focuses on the discovery side of the MCP server. Auto Apply AI adds a separate browser workflow that prepares and tracks application runs.",
  implementation:
    "I built a Python MCP server that exposes structured LinkedIn job discovery through explicit tool schemas, including the search_jobs tool with documented input parameters and predictable listing outputs.",
  result:
    "The open-source repository documents the implemented tool interfaces so clients can consume job discovery results cleanly without parsing browser pages or coupling search to application automation.",
  boundary:
    "The displayed call and result are fictional. They contain no authentic account data, request no credentials, and make no network calls.",
  stack: ["Model Context Protocol", "Python", "Structured tools"],
  sources: [["MCP repository", `${git}/linkedin_mcp`]],
};
