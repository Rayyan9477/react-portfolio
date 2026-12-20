import type { WorkProject } from "./types.ts";

const git = "https://github.com/Rayyan9477";

export const qwenImageLora: WorkProject = {
  slug: "qwen-image-lora",
  name: "Qwen-Image LoRA",
  group: "models",
  domain: "Image model training",
  status: "Published model",
  provenanceType: "published",
  contextLabel: "Third prize · Qwen-Image LoRA Training Competition",
  description:
    "A single-GPU LoRA for advertising and product imagery, with public weights, a dataset, and output comparisons.",
  motif: "model",
  proof: "Inside the training run",
  proofLabel: "From the published model card",
  evidence: {
    kind: "inventory",
    facts: [
      ["Training examples", "12,917"],
      ["Image categories", "40"],
      ["Training resolutions", "512 → 768"],
      ["Hardware", "1 × RTX 3090"],
      ["Adapter", "1.7 GB"],
      ["Base model", "Qwen-Image-2512"],
    ],
  },
  context:
    "Advertising images need more than plausible objects. Composition, light, and consistency across product categories matter when comparing a fine-tune against the base model.",
  decision:
    "Train composition at 512 px, then move to 768 px for detail. Caching text encodings let me unload the encoder during training and reserve GPU memory for the model and adapter.",
  implementation:
    "The published dataset covers 40 categories of advertising and product photography. The model card records roughly 63 hours at 512 px and 17 hours at 768 px. It also documents a deployment lesson from this run: quantized inference garbled output from the trained DoRA adapter, so the published examples use full bf16 precision.",
  result:
    "The project earned third prize in the Qwen-Image LoRA Training Competition. The archived leaderboard screenshot shows the placement.",
  boundary:
    "The numbers describe the training run. The linked model card provides actual output comparisons so readers can judge the examples directly.",
  stack: ["Qwen-Image-2512", "LoRA", "Hugging Face", "Diffusion"],
  sources: [
    [
      "Model card and output comparisons",
      "https://huggingface.co/RayyanAhmed9477/qwen-image-2512-lora-advertisement#showcase-gallery",
    ],
    [
      "Dataset card",
      "https://huggingface.co/datasets/RayyanAhmed9477/pexels-advertisement-photography",
    ],
    [
      "Archived leaderboard screenshot",
      `${git}/Rayyan9477/blob/main/assets/achievements/qwen-image-third-prize-leaderboard.png`,
    ],
  ],
};
