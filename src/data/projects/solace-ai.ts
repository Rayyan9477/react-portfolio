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
  proof: "From check-in to reflection",
  proofLabel: "Illustrative mobile flow",
  evidence: {
    kind: "sequence",
    steps: [
      {
        label: "Check in",
        value: "Choose a mood",
        detail:
          "The mobile project documents a dedicated mood surface. This example uses a fictional check-in.",
      },
      {
        label: "Reflect",
        value: "Look back on a check-in",
        detail:
          "The dashboard and mood screens are separate parts of the navigation. This example illustrates the journey between them.",
      },
      {
        label: "Journal",
        value: "Write a private reflection",
        detail:
          "The mobile repository documents a dedicated Journal screen. This preview stores no entries.",
      },
    ],
  },
  context:
    "Someone opening a wellbeing app may want to record how they feel, write a few lines, or return to a previous entry. Solace puts those actions in a mobile experience alongside a separately documented service platform.",
  decision:
    "Give mood, journal, and chat distinct places in the app. The route a person takes to log a mood should be as direct as the route to revisit it later.",
  implementation:
    "The React Native project documents sign-in and onboarding followed by Dashboard, Mood, Chat, Journal, and Profile. The platform repository separately describes service boundaries, storage and privacy considerations, and testing. The two repositories document different layers of the project.",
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
