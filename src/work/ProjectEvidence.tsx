import { type WorkProject } from "../data/work.ts";
import ProvenanceBadge from "./ProvenanceBadge.tsx";
import AutoApplyEvidence from "./evidence/AutoApplyEvidence.tsx";
import LinkedinMcpEvidence from "./evidence/LinkedinMcpEvidence.tsx";
import MedCodexTrace from "./evidence/MedCodexTrace.tsx";
import PrismTrace from "./evidence/PrismTrace.tsx";
import QwenEvidence from "./evidence/QwenEvidence.tsx";
import SolaceEvidence from "./evidence/SolaceEvidence.tsx";
import UsdVolatilityEvidence from "./evidence/UsdVolatilityEvidence.tsx";
import VeridocEvidence from "./evidence/VeridocEvidence.tsx";

export default function ProjectEvidence({ project }: { project: WorkProject }) {
  const { evidence } = project;

  return (
    <section
      className="evidence"
      data-motif={project.motif}
      id="evidence"
      aria-labelledby="evidence-heading"
    >
      <header className="evidence-heading">
        <p className="eyebrow evidence-kicker">Evidence</p>
        <h2 id="evidence-heading">{project.proof}</h2>
        <ProvenanceBadge
          type={project.provenanceType}
          label={project.proofLabel}
        />
      </header>

      <div className="evidence-body" data-testid="evidence-body">
        {evidence.kind === "lineage-trace" && <PrismTrace />}

        {evidence.kind === "escalation-gate" && <MedCodexTrace />}

        {evidence.kind === "run-sheet" && <AutoApplyEvidence />}

        {evidence.kind === "document" && (
          <VeridocEvidence lines={evidence.lines} />
        )}

        {evidence.kind === "forecast" && <UsdVolatilityEvidence />}

        {evidence.kind === "inventory" && (
          <QwenEvidence facts={evidence.facts} />
        )}

        {evidence.kind === "architecture-map" && <SolaceEvidence />}

        {evidence.kind === "contract" && <LinkedinMcpEvidence />}
      </div>

      <p className="evidence-boundary">{project.boundary}</p>
    </section>
  );
}
