import { useEffect, useRef, useState } from "react";
import {
  FiArrowDown,
  FiArrowUpRight,
  FiGithub,
  FiLinkedin,
  FiMail,
} from "react-icons/fi";
import portrait from "./assets/my-logo.webp";
import Contact from "./components/contact/contact";
import {
  currentRole,
  education,
  medCodexEfficiency,
  profile,
  recognition,
  roles,
  skills,
} from "./data/profile";

import { workProjects } from "./data/work";
import WorkCard from "./work/WorkCard";
import "./work/work.css";

const navigation = [
  ["portfolio", "Work"],
  ["professional-experience", "Experience"],
  ["skills", "Skills"],
  ["contact", "Contact"],
];

export default function App() {
  const [active, setActive] = useState("");
  const travelingTo = useRef("");
  const startNavigation = useRef<((id: string) => void) | null>(null);
  useEffect(() => {
    // The browser can resolve the initial fragment before React mounts its target.
    if (window.scrollY === 0 && window.location.hash) {
      document.getElementById(window.location.hash.slice(1))?.scrollIntoView();
    }
    let frame = 0;
    let poll = 0;
    let peak = 0;
    const lineFor = () => {
      const padding = Number.parseFloat(
        getComputedStyle(document.documentElement).scrollPaddingTop,
      );
      return Math.max(160, (Number.isFinite(padding) ? padding : 0) + 24);
    };
    const sync = () => {
      const line = lineFor();
      const requested = travelingTo.current;
      const target = requested ? document.getElementById(requested) : null;
      const top = target?.getBoundingClientRect().top;
      const reachedBottom =
        window.scrollY > 0 &&
        window.scrollY + window.innerHeight >=
          document.documentElement.scrollHeight - 2;
      if (window.scrollY > peak) peak = window.scrollY;
      const returnedHome = peak > 80 && window.scrollY < 8;
      // Hold the clicked section while its top is still below the spy line.
      // The heading can already be on screen during a slow jump.
      if (
        target &&
        top !== undefined &&
        top > line &&
        !returnedHome &&
        !reachedBottom
      ) {
        setActive((current) => (current === requested ? current : requested));
        return;
      }
      travelingTo.current = "";
      peak = 0;
      const sections = navigation
        .map(([id]) => document.getElementById(id))
        .filter((el): el is HTMLElement => !!el)
        .filter((el) => el.getBoundingClientRect().top <= line);
      const next = reachedBottom
        ? "contact"
        : (sections[sections.length - 1]?.id ?? "");
      setActive((current) => (current === next ? current : next));
    };
    const kick = () => {
      window.clearInterval(poll);
      peak = window.scrollY;
      let ticks = 0;
      sync();
      poll = window.setInterval(() => {
        ticks += 1;
        if (ticks >= 50) travelingTo.current = "";
        sync();
        if (!travelingTo.current) window.clearInterval(poll);
      }, 100);
    };
    const onScroll = () => {
      window.cancelAnimationFrame(frame);
      frame = requestAnimationFrame(sync);
    };
    const navigate = (id: string) => {
      travelingTo.current = id;
      kick();
    };
    startNavigation.current = navigate;
    const onHash = () => {
      const id = window.location.hash.slice(1);
      navigate(navigation.some(([navId]) => navId === id) ? id : "");
    };
    if (window.location.hash) onHash();
    else sync();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("hashchange", onHash);
    return () => {
      startNavigation.current = null;
      window.cancelAnimationFrame(frame);
      window.clearInterval(poll);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("hashchange", onHash);
    };
  }, []);
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <header className="site-header">
        <div className="shell header-inner">
          <a className="wordmark" href="#home" aria-label="Rayyan Ahmed home">
            rayyan<span>.ai</span>
          </a>
          <nav aria-label="Main navigation">
            {navigation.map(([id, label]) => (
              <a
                key={id}
                href={`#${id}`}
                aria-current={active === id ? "location" : undefined}
                onClick={(event) => {
                  if (
                    event.button === 0 &&
                    !event.metaKey &&
                    !event.ctrlKey &&
                    !event.shiftKey &&
                    !event.altKey
                  ) {
                    startNavigation.current?.(id);
                  }
                }}
              >
                {label}
              </a>
            ))}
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
        <section id="home" className="hero shell" aria-labelledby="hero-name">
          <div className="hero-copy">
            <p className="eyebrow">
              <span className="status-dot" />
              {profile.title}
            </p>
            <h1 id="hero-name">{profile.name}</h1>
            <p className="hero-statement">
              I build AI for <span>work that needs checking.</span>
            </p>
            <p className="hero-focus">
              {profile.location.split(",")[0]} · LangGraph, RAG, and evaluation
            </p>
            <p className="hero-description">
              I connect models to records, tools, and review workflows. My
              projects span medical coding, financial analysis, document
              extraction, and browser automation.
            </p>
            <div className="hero-actions">
              <a className="button primary" href="#portfolio">
                Explore my work <FiArrowDown aria-hidden="true" />
              </a>
              <a className="button" href="#contact">
                Let’s talk <FiArrowUpRight aria-hidden="true" />
              </a>
            </div>
            <p className="location">
              {profile.location}
              <span>
                {currentRole.title} at {currentRole.company}
              </span>
            </p>
          </div>
          <div className="hero-portrait">
            <div className="portrait-frame">
              <img src={portrait} alt={profile.name} width="600" height="600" />
            </div>
          </div>
          <div className="hero-proof">
            <div>
              <strong>{profile.experience}</strong>
              <span>Engineering and applied AI experience</span>
            </div>
            <div>
              <strong>~{medCodexEfficiency}</strong>
              <span>
                Medical-coding efficiency improvement, as reported in my résumé
              </span>
            </div>
            <div>
              <strong>{recognition.place}</strong>
              <span>{recognition.title}</span>
            </div>
          </div>
        </section>
        <section
          id="portfolio"
          className="section shell"
          aria-labelledby="work-title"
        >
          <div className="section-heading">
            <div>
              <h2 id="work-title">Selected work</h2>
              <p className="work-section-intro">
                Wellbeing, job search, financial analytics, and medical coding.
              </p>
            </div>
            <a className="text-link" href="/work/">
              Browse all eight projects <FiArrowUpRight aria-hidden="true" />
            </a>
          </div>
          <div className="featured-work">
            {workProjects.slice(0, 4).map((project) => (
              <WorkCard key={project.slug} project={project} featured />
            ))}
          </div>
          <div className="work-secondary">
            <p>Document intelligence, forecasting &amp; model training</p>
            <div className="work-index-grid">
              {workProjects.slice(4, 7).map((project) => (
                <WorkCard key={project.slug} project={project} />
              ))}
            </div>
          </div>
        </section>
        <section
          id="about"
          className="section shell about"
          aria-labelledby="about-title"
        >
          <div>
            <h2 id="about-title">How I work</h2>
          </div>
          <div className="about-copy">
            {profile.about.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </section>
        <section
          id="professional-experience"
          className="section shell"
          aria-labelledby="career-title"
        >
          <div className="section-heading">
            <div>
              <h2 id="career-title">Experience, in practice.</h2>
            </div>
            <a className="text-link" href={profile.resume} download>
              Download full resume <FiArrowDown aria-hidden="true" />
            </a>
          </div>
          <div className="timeline">
            {roles.map((role) => (
              <article
                className="role"
                key={role.company}
                data-current={
                  role.company === currentRole.company ? true : undefined
                }
              >
                <div className="role-meta">
                  <p>{role.date}</p>
                  <span>{role.location}</span>
                </div>
                <div>
                  <h3>{role.title}</h3>
                  <p className="company">{role.company}</p>
                  <ul>
                    {role.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
          <div className="recognition">
            <article>
              <p className="eyebrow">Recognition</p>
              <h3>
                {recognition.place} — {recognition.title}
              </h3>
              <p>{recognition.details}</p>
            </article>
            <article>
              <p className="eyebrow">Education</p>
              <h3>{education.degree}</h3>
              <p>{education.school}</p>
              <p>
                {education.date} · {education.location}
              </p>
            </article>
          </div>
        </section>
        <div id="experience" aria-hidden="true" />
        <section
          id="skills"
          className="section shell"
          aria-labelledby="skills-title"
        >
          <div className="section-heading">
            <div>
              <h2 id="skills-title">From orchestration to operations.</h2>
            </div>
            <p>
              The tools behind the work,
              <br />
              organized by what they enable.
            </p>
          </div>
          <div className="skills-grid">
            {skills.map((group) => (
              <article key={group.title}>
                <h3>{group.title}</h3>
                <p>{group.description}</p>
                <ul className="tags">
                  {group.items.map((skill) => (
                    <li key={skill}>{skill}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>
        <Contact />
      </main>
      <footer className="shell site-footer">
        <a className="wordmark" href="#home">
          rayyan<span>.ai</span>
        </a>
        <p>© {new Date().getFullYear()} Rayyan Ahmed</p>
        <div className="socials">
          <a
            href={profile.github}
            aria-label="GitHub"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FiGithub />
          </a>
          <a
            href={profile.linkedin}
            aria-label="LinkedIn"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FiLinkedin />
          </a>
          <a href={`mailto:${profile.email}`} aria-label="Email Rayyan">
            <FiMail />
          </a>
        </div>
      </footer>
    </>
  );
}
