import type { Evidence } from "../../data/projects/types.ts";

type DocumentLines = Extract<Evidence, { kind: "document" }>["lines"];

export default function VeridocEvidence({ lines }: { lines: DocumentLines }) {
  return (
    <div className="document-proof">
      <fieldset className="evidence-controls">
        <legend>Extracted fields</legend>
        {lines.map((line, index) => (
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
          {lines.map((line) => (
            <div key={line.region} data-region={line.region}>
              <dt>{line.label}</dt>
              <dd>{line.value}</dd>
            </div>
          ))}
        </dl>
      </figure>
    </div>
  );
}
