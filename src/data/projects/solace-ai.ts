import type { WorkProject } from "./types.ts";

const git = "https://github.com/Rayyan9477";

export const solaceAi: WorkProject = {
  slug: "solace-ai",
  name: "Solace AI",
  group: "products",
  domain: "Mental wellbeing",
  status: "Public repository",
  provenanceType: "illustrative",
  contextLabel: "Public repository",
  description:
    "A mental-wellbeing platform and mobile app separating mood check-ins, journaling, and chat across distinct screens and service layers.",
  motif: "mobile",
  proof: "Two-repository wellbeing architecture",
  proofLabel: "Illustrative architecture map",
  evidence: {
    kind: "architecture-map",
  },
  context:
    "Someone opening a wellbeing app may want to record how they feel, write a few lines, or return to a previous entry. Solace puts those actions in a mobile experience alongside a separately documented service platform.",
  decision:
    "Give mood, journal, and chat distinct places in the app. The route a person takes to log a mood should be as direct as the route to revisit it later.",
  implementation:
    "I separated the React Native client (sign-in, onboarding, Dashboard, Mood, Chat, Journal, Profile) from the platform repository documenting service boundaries, storage, privacy considerations, and testing.",
  result:
    "The mobile repository provides a high-fidelity implementation of the navigation and screens. Several screens use sample data or have different levels of integration, as documented in the repository.",
  boundary:
    "The walkthrough uses fictional content and has no backend connection. Solace sits in the wellbeing space. The portfolio describes its engineering and makes no claim about clinical efficacy.",
  stack: ["React Native", "TypeScript", "Service architecture"],
  sources: [
    ["Platform repository", `${git}/Solace-AI`],
    ["Mobile repository", `${git}/Solace-AI-Mobile`],
  ],
};
