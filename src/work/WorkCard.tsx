import { FiArrowRight } from "react-icons/fi";
import { workPath, type WorkProject } from "../data/work.ts";

const preview: Record<WorkProject["motif"], string[]> = {
  mobile: ["Check in", "A moment to reflect", "Journal"],
  run: ["Discover", "Review", "Simulated"],
  ledger: ["Source records", "6 / 120", "5%"],
  review: ["Clinical context", "Missing detail", "Review"],
  page: ["INV-1042", "Issue date", "$248.00"],
  chart: ["Baseline", "Recent window", "Drift signal"],
  model: ["512 px", "768 px", "RTX 3090"],
  contract: ["Request", "Job discovery", "Result"],
};

export default function WorkCard({
  project,
  featured = false,
  headingTag = "h3",
}: {
  project: WorkProject;
  featured?: boolean;
  headingTag?: "h3" | "h4";
}) {
  const Heading = headingTag;
  return (
    <article className="work-card" data-project={project.slug}>
      {featured && (
        <div className="work-card-preview" data-motif={project.motif}>
          <div className="work-card-diagram" aria-hidden="true">
            {preview[project.motif].map((line) => (
              <span key={line}>{line}</span>
            ))}
          </div>
          <p className="work-preview-label">{project.proofLabel}</p>
        </div>
      )}
      <div className="work-card-copy">
        <p className="work-meta" id={`work-scope-${project.slug}`}>
          {project.domain} <span aria-hidden="true">·</span> {project.status}
        </p>
        <Heading>
          <a
            href={workPath(project.slug)}
            aria-describedby={`work-scope-${project.slug}`}
          >
            {project.name} <FiArrowRight aria-hidden="true" />
          </a>
        </Heading>
        <p>{project.description}</p>
        <ul className="tags" role="list" aria-label="Technology">
          {project.stack.slice(0, 3).map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>
    </article>
  );
}
