import { type WorkProject } from "../data/work.ts";
import ProvenanceBadge from "./ProvenanceBadge.tsx";

const drift = [
  { week: "Week 1", score: 8 },
  { week: "Week 2", score: 14 },
  { week: "Week 3", score: 18 },
  { week: "Week 4", score: 31 },
];
const driftThreshold = 25;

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
          <div className="document-proof">
            <fieldset className="evidence-controls">
              <legend>Extracted fields</legend>
              {evidence.lines.map((line, index) => (
                <div className="field-selector" key={line.region}>
                  <input
                    type="radio"
                    name="invoice-field"
                    id={`source-${line.region}`}
                    aria-describedby={`region-${line.region}`}
                    defaultChecked={index === 0}
                  />
                  <label htmlFor={`source-${line.region}`}>{line.label}</label>
                  <p className="source-region" id={`region-${line.region}`}>
                    <strong>{line.value}</strong> <span>{line.detail}</span>
                  </p>
                </div>
              ))}
            </fieldset>
            <figure className="invoice" aria-labelledby="invoice-caption">
              <figcaption id="invoice-caption">EXAMPLE INVOICE</figcaption>
              <dl>
                {evidence.lines.map((line) => (
                  <div key={line.region} data-region={line.region}>
                    <dt>{line.label}</dt>
                    <dd>{line.value}</dd>
                  </div>
                ))}
              </dl>
            </figure>
          </div>
        )}

        {evidence.kind === "forecast" && (
          <figure className="drift-figure">
            <figcaption>
              Example drift scores by observation window · illustrative
              threshold {driftThreshold / 100}
            </figcaption>
            <ul>
              {drift.map(({ week, score }) => (
                <li key={week}>
                  <span>{week}</span>
                  <meter
                    aria-label={`${week} drift score`}
                    min={0}
                    max={0.4}
                    low={0.15}
                    high={driftThreshold / 100}
                    optimum={0}
                    value={score / 100}
                  />
                  <strong>
                    {(score / 100).toFixed(2)}
                    {score > driftThreshold ? " · above threshold" : ""}
                  </strong>
                </li>
              ))}
            </ul>
          </figure>
        )}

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
