import type { WorkProject } from "./types.ts";

const git = "https://github.com/Rayyan9477";

export const usdVolatilityForecasting: WorkProject = {
  slug: "usd-volatility-forecasting",
  name: "EUR/USD Volatility Forecasting MLOps",
  group: "models",
  domain: "Forecasting operations",
  status: "Open source",
  provenanceType: "synthetic",
  contextLabel: "Open source",
  description:
    "A reproducible pipeline for modeling EUR/USD volatility and tracking the input distribution after deployment.",
  motif: "chart",
  proof: "What a drift signal looks like",
  proofLabel: "Synthetic monitoring series",
  evidence: { kind: "forecast" },
  context:
    "A forecast is only one part of a working ML pipeline. Someone operating it later needs to know how it was trained and whether the input data still resembles the data used to validate it.",
  decision:
    "Use time-ordered validation and keep training artifacts versioned. Track drift separately from prediction errors so an operator can investigate changes in inputs before interpreting model performance.",
  implementation:
    "I built an end-to-end EUR/USD volatility pipeline covering data preparation, volatility features, XGBoost training with time-ordered splits, and a FastAPI serving layer, backed by MLflow and DVC versioning, Airflow scheduling, and Prometheus/Grafana observability.",
  result:
    "The local stack demonstrates a broader workflow from training to observability. The documented hosted setup exposes a smaller subset of that stack.",
  boundary:
    "The chart uses invented drift scores. It demonstrates how a recent window can cross an illustrative threshold. It provides no historical result, model performance estimate, or trading signal.",
  stack: [
    "XGBoost",
    "MLflow",
    "DVC",
    "Airflow",
    "FastAPI",
    "Prometheus",
    "Grafana",
  ],
  sources: [
    ["Pipeline repository", `${git}/MLOps-Pipeline-for-USD-Forecasting`],
  ],
};
