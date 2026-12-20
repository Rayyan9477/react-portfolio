const mobileSurfaces = [
  "Dashboard",
  "Mood",
  "Chat",
  "Journal",
  "Profile",
] as const;

const platformBoundaries = [
  "Service boundaries",
  "Storage & privacy considerations",
  "Testing",
] as const;

export default function SolaceEvidence() {
  return (
    <div className="arch-map" data-evidence-layout="architecture-map">
      <section
        className="arch-layer"
        data-layer="mobile"
        aria-labelledby="solace-layer-mobile"
      >
        <p className="arch-layer-kicker">Layer 1 — Mobile client</p>
        <h3 className="arch-layer-title" id="solace-layer-mobile">
          <span>Solace-AI-Mobile</span>{" "}
          <span className="arch-layer-stack">
            <span className="arch-layer-sep" aria-hidden="true">
              ·
            </span>{" "}
            <span className="sr-only">built with</span> React Native /
            TypeScript
          </span>
        </h3>
        <div className="arch-flow">
          <span className="arch-entry">Sign-in &amp; onboarding</span>{" "}
          <span className="arch-flow-arrow" aria-hidden="true">
            →
          </span>{" "}
          <span className="sr-only">navigates to</span>{" "}
          <ul
            className="arch-surfaces"
            role="list"
            aria-label="Primary app surfaces"
          >
            {mobileSurfaces.map((surface) => (
              <li key={surface} data-surface={surface.toLowerCase()}>
                {surface}
              </li>
            ))}
          </ul>
        </div>
        <p className="arch-note">
          High-fidelity navigation and screens; several screens use sample data
          or varying integration levels as documented in the mobile repository.
        </p>
      </section>

      <p className="arch-connector">
        <span>Separate repository boundary</span> —{" "}
        <span>no live backend connection in this preview</span>
      </p>

      <section
        className="arch-layer"
        data-layer="platform"
        aria-labelledby="solace-layer-platform"
      >
        <p className="arch-layer-kicker">Layer 2 — Service platform</p>
        <h3 className="arch-layer-title" id="solace-layer-platform">
          Solace-AI
        </h3>
        <ul
          className="arch-boundaries"
          role="list"
          aria-label="Documented platform boundaries"
        >
          {platformBoundaries.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <p className="arch-note">
          Chat is separated as its own surface alongside Mood and Journal; this
          portfolio preview has no live backend or model transcript and makes no
          claim of clinical efficacy.
        </p>
      </section>
    </div>
  );
}
