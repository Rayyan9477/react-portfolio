const driftSeries = [
  { week: "Week 1", score: 0.08, status: "baseline", zone: "baseline" },
  { week: "Week 2", score: 0.14, status: "baseline", zone: "baseline" },
  { week: "Week 3", score: 0.18, status: "watch zone", zone: "watch" },
  { week: "Week 4", score: 0.31, status: "above threshold", zone: "alert" },
] as const;

const maxScore = 0.4;
const thresholdScore = 0.25;
const thresholdPercent = (thresholdScore / maxScore) * 100;
const scaleTicks = [0, 0.1, 0.2, 0.25, 0.3, 0.4] as const;

export default function UsdVolatilityEvidence() {
  return (
    <figure className="drift-figure" aria-labelledby="drift-caption">
      <figcaption id="drift-caption">
        Example drift scores by observation window · watch zone 0.15–0.25 ·
        illustrative threshold {thresholdScore.toFixed(2)}
        <span className="sr-only"> (scale 0.00 to 0.40)</span>
      </figcaption>
      <div className="drift-chart">
        <div className="drift-plot">
          <div className="drift-overlay" aria-hidden="true">
            <div className="drift-overlay-track">
              <span
                className="drift-threshold-line"
                data-testid="drift-threshold-line"
                style={{ left: `${thresholdPercent}%` }}
              >
                <span className="drift-threshold-label">
                  {thresholdScore.toFixed(2)} threshold
                </span>
              </span>
            </div>
          </div>
          <ul className="drift-list" role="list">
            {driftSeries.map(({ week, score, status, zone }) => (
              <li className="drift-row" key={week}>
                <span className="drift-week">{week}</span>
                <span className="drift-track" aria-hidden="true">
                  <span
                    className="drift-fill"
                    data-zone={zone}
                    style={{ width: `${(score / maxScore) * 100}%` }}
                  />
                  <span
                    className="drift-track-threshold"
                    style={{ left: `${thresholdPercent}%` }}
                  />
                </span>
                <strong className="drift-value">
                  {score.toFixed(2)} · {status}
                </strong>
              </li>
            ))}
          </ul>
        </div>
        <div className="drift-scale-row" aria-hidden="true">
          <div className="drift-scale">
            {scaleTicks.map((tick) => {
              const isStart = tick === 0;
              const isEnd = tick === maxScore;
              const isThreshold = tick === thresholdScore;
              const classes = [
                "drift-tick",
                isStart ? "drift-tick-start" : "",
                isEnd ? "drift-tick-end" : "",
                isThreshold ? "drift-tick-threshold" : "",
              ]
                .filter(Boolean)
                .join(" ");

              return (
                <span
                  key={tick}
                  className={classes}
                  style={{ left: `${(tick / maxScore) * 100}%` }}
                >
                  {tick.toFixed(2)}
                </span>
              );
            })}
          </div>
        </div>
      </div>
    </figure>
  );
}
