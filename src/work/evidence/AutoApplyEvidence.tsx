type RunStepState = "sample" | "preview" | "paused" | "simulated";

type RunStep = {
  heading: string;
  badge: string;
  value: string;
  detail: string;
  state: RunStepState;
};

const runSteps: readonly RunStep[] = [
  {
    heading: "01 · Discover",
    badge: "Fictional listing",
    value: "Data Engineer · Sample Studio",
    detail:
      "Fictional listing entering discovery and semantic resume matching; no live job board visited.",
    state: "sample",
  },
  {
    heading: "02 · Tailor",
    badge: "Preview only",
    value: "Draft stage modeled, not generated here",
    detail:
      "In the repository workflow, candidate experience is compared against listing requirements for tailored drafts; this static preview generates no documents.",
    state: "preview",
  },
  {
    heading: "03 · Review checkpoint",
    badge: "Paused gate",
    value: "Stopped for human approval",
    detail:
      "Human-intervention gate (e.g., inspection or CAPTCHA/2FA handoff) pauses the workflow before any live action can proceed.",
    state: "paused",
  },
  {
    heading: "04 · Simulated result",
    badge: "Status: simulated",
    value: "No application was submitted",
    detail:
      "Run mode remains separated from application status: completing preview steps with live mode off records a simulated outcome, never a live submission.",
    state: "simulated",
  },
];

export default function AutoApplyEvidence() {
  return (
    <div className="run-sheet" data-evidence-layout="run-sheet">
      <div
        className="run-sheet-status"
        role="group"
        aria-label="Run safety status"
      >
        <p className="run-sheet-flag" data-status="simulated">
          <span className="run-sheet-flag-label">Run mode:</span>{" "}
          <strong>simulated (live mode off)</strong>
        </p>
        <p className="run-sheet-flag" data-status="none">
          <span className="run-sheet-flag-label">Submission status:</span>{" "}
          <strong>No application was submitted</strong>
        </p>
      </div>

      <ol className="run-sheet-steps" role="list">
        {runSteps.map((step) => (
          <li
            className="run-sheet-step"
            data-step-state={step.state}
            key={step.heading}
          >
            <div className="run-sheet-step-head">
              <span className="run-sheet-step-index">{step.heading}</span>{" "}
              <span className="sr-only">—</span>{" "}
              <span className="run-sheet-state" data-state={step.state}>
                {step.badge}
              </span>
            </div>
            <p className="run-sheet-step-value">{step.value}</p>
            <p className="run-sheet-step-detail">{step.detail}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
