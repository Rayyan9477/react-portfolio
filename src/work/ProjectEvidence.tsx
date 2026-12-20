import { type WorkProject } from "../data/work.ts";
import ProvenanceBadge from "./ProvenanceBadge.tsx";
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
        {evidence.kind === "sequence" && (
          <ol className="sequence">
            {evidence.steps.map((step, index) => (
              <li key={step.label}>
                <details name="workflow-steps" open={index === 0}>
                  <summary>{step.label}</summary>
                  <div className="evidence-stage">
                    <p className="stage-value">{step.value}</p>
                    <p>{step.detail}</p>
                  </div>
                </details>
              </li>
            ))}
          </ol>
        )}

        {evidence.kind === "document" && (
          <VeridocEvidence lines={evidence.lines} />
        )}

        {evidence.kind === "forecast" && <UsdVolatilityEvidence />}

        {evidence.kind === "inventory" && (
          <dl className="model-inventory">
            {evidence.facts.map(([label, value]) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        )}

        {evidence.kind === "contract" && (
          <div className="contract">
            <section>
              <h3>Fixture request</h3>
              <pre>
                {JSON.stringify(
                  {
                    tool: "search_jobs",
                    arguments: { keywords: "Data Engineer", remote: true },
                  },
                  null,
                  2,
                )}
              </pre>
            </section>
            <section>
              <h3>Fixture result</h3>
              <pre>
                {JSON.stringify(
                  {
                    jobs: [
                      {
                        title: "Data Engineer",
                        employer: "Sample Studio",
                        remote: true,
                      },
                    ],
                  },
                  null,
                  2,
                )}
              </pre>
            </section>
          </div>
        )}
      </div>

      <p className="evidence-boundary">{project.boundary}</p>
    </section>
  );
}
