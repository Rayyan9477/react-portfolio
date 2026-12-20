import {
  FiArrowDown,
  FiArrowLeft,
  FiArrowRight,
  FiArrowUpRight,
} from "react-icons/fi";
import { profile } from "../data/profile.ts";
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
              {label} <FiArrowDown aria-hidden="true" />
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
        <h2 id="experiments-title">Earlier experiments</h2>
        <div className="other-work">
          <a className="text-link" href="https://github.com/Rayyan9477/ocr-app">
            OCR App <FiArrowUpRight aria-hidden="true" />
          </a>
          <a
            className="text-link"
            href="https://github.com/Rayyan9477/speech_emotion_classification"
          >
            Speech Emotion Classification <FiArrowUpRight aria-hidden="true" />
          </a>
        </div>
      </section>
    </>
  );
}

function CaseStudy({ project }: { project: WorkProject }) {
  const index = workProjects.indexOf(project);
  const previous =
    workProjects[(index + workProjects.length - 1) % workProjects.length];
  const next = workProjects[(index + 1) % workProjects.length];

  return (
    <article className="work-case">
      <header className="work-hero shell">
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
            Project evidence <FiArrowDown aria-hidden="true" />
          </a>
          <a href="#engineering">
            Engineering <FiArrowDown aria-hidden="true" />
          </a>
          <a href="#sources">
            Sources <FiArrowDown aria-hidden="true" />
          </a>
        </nav>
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
                  ? "Résumé-reported outcome"
                  : "Scope & outcome"}
              </h3>
              <p>{project.result}</p>
            </div>
          </div>
          <ul className="tags" aria-label="Technology">
            {project.stack.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>
        <section
          id="sources"
          className="case-sources"
          aria-labelledby="sources-heading"
        >
          <h2 id="sources-heading">Sources</h2>
          <ul>
            {project.sources.map(([label, href]) => (
              <li key={href}>
                <a className="text-link" href={href}>
                  {label} <FiArrowUpRight aria-hidden="true" />
                </a>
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
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <header className="site-header">
        <div className="shell header-inner">
          <a className="wordmark" href="/" aria-label="Rayyan Ahmed home">
            rayyan<span>.ai</span>
          </a>
          <nav aria-label="Main navigation">
            <a href="/work/" aria-current={project ? undefined : "page"}>
              Work
            </a>
            <a href="/#professional-experience">Experience</a>
            <a href="/#contact">Contact</a>
          </nav>
          <a
            className="button small header-resume"
            href={profile.resume}
            download
          >
            Resume <FiArrowDown aria-hidden="true" />
          </a>
        </div>
      </header>
      <main id="main" tabIndex={-1}>
        {project ? <CaseStudy project={project} /> : <WorkIndex />}
      </main>
      <footer className="shell site-footer work-footer">
        <a className="wordmark" href="/" aria-label="Rayyan Ahmed home">
          rayyan<span>.ai</span>
        </a>
        <div>
          <a href={profile.github}>GitHub</a>
          <a href={profile.linkedin}>LinkedIn</a>
          <a href="/#contact">Contact</a>
        </div>
      </footer>
    </>
  );
}
