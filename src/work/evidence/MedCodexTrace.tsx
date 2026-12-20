export default function MedCodexTrace() {
  return (
    <div className="medcodex-gate" data-trace-layout="escalation-gate">
      <figure
        className="medcodex-note"
        data-gate-panel="note"
        aria-labelledby="medcodex-note-label"
      >
        <p className="medcodex-eyebrow" id="medcodex-note-label">
          Pinned clinical note · Fictional, no patient records
        </p>
        <blockquote className="medcodex-quote">
          “Follow-up visit. Procedure details unavailable.”
        </blockquote>
        <figcaption className="medcodex-caption">
          Visit description is present, while procedure details remain
          unspecified.
        </figcaption>
      </figure>

      <div className="medcodex-split" data-gate-split="true">
        <section
          className="medcodex-panel medcodex-panel-check"
          data-gate-panel="check"
          aria-labelledby="medcodex-check-heading"
        >
          <p className="medcodex-eyebrow">Support check · Blocked</p>
          <h3 className="medcodex-panel-value" id="medcodex-check-heading">
            Procedure detail missing
          </h3>
          <p className="medcodex-panel-detail">
            Consistency check detects that the clinical note lacks procedure
            documentation required to validate a candidate code.
          </p>
        </section>

        <section
          className="medcodex-panel medcodex-panel-escalation"
          data-gate-panel="escalation"
          aria-labelledby="medcodex-escalation-heading"
        >
          <p className="medcodex-eyebrow">Escalation · Abstain</p>
          <h3 className="medcodex-panel-value" id="medcodex-escalation-heading">
            No billing code emitted
          </h3>
          <p className="medcodex-panel-detail">
            The unresolved case stays attached to the source note for human
            coder review. The example produces no billing code.
          </p>
        </section>
      </div>
    </div>
  );
}
