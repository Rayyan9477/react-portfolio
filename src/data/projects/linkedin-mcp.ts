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
};
