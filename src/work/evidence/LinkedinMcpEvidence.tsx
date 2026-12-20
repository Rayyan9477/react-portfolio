import { IconInternalArrow } from "../../components/chrome/Icons.tsx";
import { workPath } from "../../data/projects/types.ts";

const requestFixture = {
  tool: "search_jobs",
  arguments: { keywords: "Data Engineer", remote: true },
};

const responseFixture = {
  jobs: [
    {
      title: "Data Engineer",
      employer: "Sample Studio",
      remote: true,
    },
  ],
};

export default function LinkedinMcpEvidence() {
  return (
    <div className="mcp-contract" data-evidence-layout="mcp-contract">
      <div className="contract">
        <section>
          <h3>Fixture request · documented input names</h3>
          <pre>{JSON.stringify(requestFixture, null, 2)}</pre>
        </section>
        <section>
          <h3>Fixture result · simplified fictional listing</h3>
          <pre>{JSON.stringify(responseFixture, null, 2)}</pre>
        </section>
      </div>

      <div className="contract-boundary">
        <div className="contract-boundary-flow">
          <span className="contract-boundary-label">Workflow boundary</span>
          <p>
            <span>
              <strong>Discovery tool:</strong> LinkedIn MCP (read-only
              structured search)
            </span>{" "}
            <span className="contract-boundary-arrow" aria-hidden="true">
              →
            </span>{" "}
            <span className="sr-only">separate from</span>{" "}
            <span>
              <strong>Application workflow:</strong> Auto Apply AI
            </span>
          </p>
        </div>
        <a
          className="text-link contract-boundary-link"
          href={workPath("auto-apply-ai")}
        >
          See Auto Apply AI <IconInternalArrow />
        </a>
      </div>
    </div>
  );
}
