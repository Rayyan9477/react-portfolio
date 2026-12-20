import { autoApplyAi } from "./projects/auto-apply-ai.ts";
import { linkedinMcp } from "./projects/linkedin-mcp.ts";
import { medcodex } from "./projects/medcodex.ts";
import { prism } from "./projects/prism.ts";
import { qwenImageLora } from "./projects/qwen-image-lora.ts";
import { solaceAi } from "./projects/solace-ai.ts";
import {
  workGroups,
  workPath,
  type Evidence,
  type ProjectStatus,
  type ProvenanceType,
  type Step,
  type WorkProject,
} from "./projects/types.ts";
import { usdVolatilityForecasting } from "./projects/usd-volatility-forecasting.ts";
import { veridoc } from "./projects/veridoc.ts";

export {
  workGroups,
  workPath,
  type Evidence,
  type ProjectStatus,
  type ProvenanceType,
  type Step,
  type WorkProject,
};

export const workProjects: WorkProject[] = [
  solaceAi,
  autoApplyAi,
  prism,
  medcodex,
  veridoc,
  usdVolatilityForecasting,
  qwenImageLora,
  linkedinMcp,
];
