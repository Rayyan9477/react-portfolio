import { IconExternalArrow } from "../../components/chrome/Icons.tsx";
import {
  qwenLeaderboardUrl,
  qwenShowcaseUrl,
} from "../../data/projects/qwen-image-lora.ts";

export default function QwenEvidence({ facts }: { facts: [string, string][] }) {
  return (
    <div className="model-card" data-evidence-layout="model-card">
      <dl className="model-inventory">
        {facts.map(([label, value]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>

      <div
        className="model-outputs"
        role="group"
        aria-label="Published model outputs"
      >
        <p className="model-outputs-label">Published outputs</p>
        <div className="model-outputs-links">
          <a
            className="text-link model-outputs-link"
            href={qwenShowcaseUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            View Base vs. Fine-Tune comparisons on Hugging Face{" "}
            <IconExternalArrow />
          </a>
          <a
            className="text-link model-outputs-link"
            href={qwenLeaderboardUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            View archived 3rd-prize leaderboard <IconExternalArrow />
          </a>
        </div>
      </div>
    </div>
  );
}
