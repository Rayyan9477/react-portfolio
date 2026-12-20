import { FiArrowLeft, FiArrowRight } from "react-icons/fi";
import {
  IconAnchorDown,
  IconDownload,
  IconExternalArrow,
  IconInternalArrow,
} from "../components/chrome/Icons.tsx";
import SiteFooter from "../components/chrome/SiteFooter.tsx";
import SiteHeader from "../components/chrome/SiteHeader.tsx";
import SkipLink from "../components/chrome/SkipLink.tsx";
import {
  workGroups,
  workPath,
  workProjects,
  type WorkProject,
} from "../data/work.ts";
import ProjectEvidence from "./ProjectEvidence.tsx";
import WorkCard from "./WorkCard.tsx";

function WorkIndex() {
  return (
    <>
      <section className="work-hero shell">
        <p className="work-meta">Rayyan Ahmed · Project index</p>
        <h1>Work</h1>
        <p className="work-deck">
          Eight projects across AI products, enterprise workflows, and machine
          learning. Each case explains an engineering decision and includes a
          walkthrough or a published reference.
        </p>
        <nav className="work-jumps" aria-label="Project categories">
          {Object.entries(workGroups).map(([id, label]) => (
            <a key={id} href={`#${id}`}>
              {label} <IconAnchorDown />
            </a>
          ))}
        </nav>
      </section>
      {Object.entries(workGroups).map(([id, label]) => (
        <section
          className="work-group shell"
          key={id}
          id={id}
          aria-labelledby={`${id}-title`}
        >
          <h2 id={`${id}-title`}>{label}</h2>
          <div className="work-index-grid">
            {workProjects
              .filter((project) => project.group === id)
              .map((project) => (
                <WorkCard project={project} key={project.slug} />
              ))}
          </div>
        </section>
      ))}
      <section className="work-group shell" aria-labelledby="experiments-title">
        <h2 id="experiments-title">Earlier repositories</h2>
        <div className="other-work">
          <CaseSourceLink
            className="text-link"
            href="https://github.com/Rayyan9477/ocr-app"
            label="OCR App"
          />
          <CaseSourceLink
            className="text-link"
            href="https://github.com/Rayyan9477/speech_emotion_classification"
            label="Speech Emotion Classification"
          />
        </div>
      </section>
    </>
  );
}

function CaseSourceLink({
  label,
  href,
  className,
}: {
  label: string;
  href: string;
  className: string;
}) {
  if (/^https?:\/\//i.test(href)) {
    return (
      <a
        className={className}
        href={href}
        target="_blank"
        rel="noopener noreferrer"
      >
        {label} <IconExternalArrow />
      </a>
    );
  }
  if (/\.pdf(?:$|[?#])/i.test(href)) {
    return (
      <a className={className} href={href} download>
        {label} <IconDownload />
      </a>
    );
  }
  return (
    <a className={className} href={href}>
      {label} <IconInternalArrow />
    </a>
  );
}

function CaseStudy({ project }: { project: WorkProject }) {
  const index = workProjects.indexOf(project);
  const previous =
    workProjects[(index + workProjects.length - 1) % workProjects.length];
  const next = workProjects[(index + 1) % workProjects.length];
  const primarySource = project.sources[0];

  return (
    <article className="work-case">
      <header className="work-hero shell">
        <div className="case-hero-main">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <a href="/">Home</a>
            <span aria-hidden="true">/</span>
            <a href="/work/">Work</a>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{project.name}</span>
          </nav>
          <p className="work-meta">
            {project.domain} <span aria-hidden="true">·</span>{" "}
            <strong>{project.status}</strong>
          </p>
          <h1>{project.name}</h1>
          <p className="work-deck">{project.description}</p>
          <nav className="work-jumps" aria-label="On this page">
            <a href="#evidence">
              Evidence <IconAnchorDown />
            </a>
            <a href="#engineering">
              Engineering <IconAnchorDown />
            </a>
            <a href="#sources">
              Sources <IconAnchorDown />
            </a>
          </nav>
        </div>
        <aside
          className="case-hero-meta"
          data-testid="case-hero-meta"
          aria-label="Project details"
        >
          <dl className="case-meta-list">
            <div className="case-meta-row">
              <dt>Context</dt>
              <dd>{project.contextLabel}</dd>
            </div>
            <div className="case-meta-row">
              <dt>Stack</dt>
              <dd>
                <ul
                  className="tags"
                  role="list"
                  aria-label="Technology"
                  data-testid="case-stack-pills"
                >
                  {project.stack.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </dd>
            </div>
          </dl>
          {primarySource && (
            <CaseSourceLink
              label={primarySource[0]}
              href={primarySource[1]}
              className="button small case-primary-source"
            />
          )}
        </aside>
      </header>
      <div className="shell case-body">
        <section className="case-problem" aria-labelledby="problem-heading">
          <h2 id="problem-heading">The problem</h2>
          <p>{project.context}</p>
        </section>
        <ProjectEvidence project={project} />
        <section
          id="engineering"
          className="case-engineering"
          aria-labelledby="engineering-heading"
        >
          <h2 id="engineering-heading">Engineering</h2>
          <div className="case-notes">
            <div>
              <h3>The decision</h3>
              <p>{project.decision}</p>
            </div>
            <div>
              <h3>What I built</h3>
              <p>{project.implementation}</p>
            </div>
            <div>
              <h3>
                {project.status === "Private enterprise work"
                  ? "Reported outcome"
                  : "Scope & outcome"}
              </h3>
              <p>{project.result}</p>
            </div>
          </div>
        </section>
        <section
          id="sources"
          className="case-sources"
          aria-labelledby="sources-heading"
        >
          <h2 id="sources-heading">Sources</h2>
          <ul role="list">
            {project.sources.map(([label, href]) => (
              <li key={href}>
                <CaseSourceLink
                  label={label}
                  href={href}
                  className="text-link"
                />
              </li>
            ))}
          </ul>
        </section>
        <nav className="case-navigation" aria-label="Case studies">
          <a
            href={workPath(previous.slug)}
            aria-label={`Previous case: ${previous.name}`}
          >
            <span>
              <FiArrowLeft aria-hidden="true" /> Previous case
            </span>
            <strong>{previous.name}</strong>
          </a>
          <a
            className="case-next"
            href={workPath(next.slug)}
            aria-label={`Next case: ${next.name}`}
          >
            <span>
              Next case <FiArrowRight aria-hidden="true" />
            </span>
            <strong>{next.name}</strong>
          </a>
          <a className="case-all" href="/work/">
            All work
          </a>
        </nav>
      </div>
    </article>
  );
}

export default function WorkPage({ project }: { project?: WorkProject }) {
  return (
    <>
      <SkipLink />
      <SiteHeader mode="work" />
      <main id="main" tabIndex={-1}>
        {project ? <CaseStudy project={project} /> : <WorkIndex />}
      </main>
      <SiteFooter mode="work" />
    </>
  );
}
