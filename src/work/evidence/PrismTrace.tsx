type LineageStage = {
  id: "counts" | "calculation" | "narrative";
  index: string;
  value: string;
  detail: string;
};

const lineageStages: readonly LineageStage[] = [
  {
    id: "counts",
    index: "01 · Source counts",
    value: "120 invoices · 6 late",
    detail: "Two fictional counts used to illustrate governed metric lineage.",
  },
  {
    id: "calculation",
    index: "02 · Deterministic calculation",
    value: "6 ÷ 120 = 5%",
    detail:
      "Calculated outside the LLM so numerator and denominator remain inspectable beside the result.",
  },
  {
    id: "narrative",
    index: "03 · Grounded narrative",
    value: "5% of invoices were late",
    detail:
      "Narrative references the deterministic figure while both source counts stay directly inspectable in this trace.",
  },
];

export default function PrismTrace() {
  return (
    <ol
      className="prism-lineage"
      role="list"
      data-trace-layout="lineage"
      aria-label="Synthetic metric lineage"
    >
      {lineageStages.map((stage) => (
        <li className="prism-stage" data-stage={stage.id} key={stage.id}>
          <p className="prism-stage-index">{stage.index}</p>
          <p className="prism-stage-value">{stage.value}</p>
          <p className="prism-stage-detail">{stage.detail}</p>
        </li>
      ))}
    </ol>
  );
}
