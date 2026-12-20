import { useEffect, useRef, useState } from "react";
import portrait from "./assets/my-logo.webp";
import {
  IconAnchorDown,
  IconDownload,
  IconInternalArrow,
} from "./components/chrome/Icons";
import SiteFooter from "./components/chrome/SiteFooter";
import SiteHeader, { type NavSection } from "./components/chrome/SiteHeader";
import SkipLink from "./components/chrome/SkipLink";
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

import { workGroups, workPath, workProjects } from "./data/work";
import WorkCard from "./work/WorkCard";
import "./work/work.css";

const navigation: [NavSection, string][] = [
  ["portfolio", "Work"],
  ["professional-experience", "Experience"],
  ["skills", "Skills"],
  ["contact", "Contact"],
];

const featuredSlugs = new Set([
  "solace-ai",
  "auto-apply-ai",
  "prism",
  "medcodex",
]);

const workGroupEntries = Object.entries(workGroups) as [
  keyof typeof workGroups,
  string,
][];

export default function App() {
  const [active, setActive] = useState<NavSection | "">("");
  const travelingTo = useRef<NavSection | "">("");
  const startNavigation = useRef<((id: NavSection | "") => void) | null>(null);
  useEffect(() => {
    // The browser can resolve the initial fragment before React mounts its target.
    if (window.scrollY === 0 && window.location.hash) {
      document.getElementById(window.location.hash.slice(1))?.scrollIntoView();
    }
    let disposed = false;
    let frame = 0;
    let poll = 0;
    let peak = 0;
    let lastNavTarget: NavSection | "" = "";
    let lastNavScrollY = window.scrollY;
    const findNavId = (id: string): NavSection | undefined =>
      navigation.find(([navId]) => navId === id)?.[0];
    const lineFor = () => {
      const padding = Number.parseFloat(
        getComputedStyle(document.documentElement).scrollPaddingTop,
      );
      // Add hysteresis beyond scroll-padding-top so web-font swaps (~27px)
      // do not knock a navigated section back to the previous link.
      return Math.max(160, (Number.isFinite(padding) ? padding : 0) + 36);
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
      if (requested && target && top !== undefined && top <= line) {
        lastNavTarget = requested;
        lastNavScrollY = window.scrollY;
      } else if (Math.abs(window.scrollY - lastNavScrollY) > 64) {
        lastNavTarget = "";
      }
      travelingTo.current = "";
      peak = 0;
      const sections = navigation
        .map(([id]) => ({ id, el: document.getElementById(id) }))
        .filter((entry): entry is { id: NavSection; el: HTMLElement } =>
          Boolean(entry.el),
        )
        .filter(({ el }) => el.getBoundingClientRect().top <= line);
      const next: NavSection | "" = reachedBottom
        ? "contact"
        : (sections[sections.length - 1]?.id ?? "");
      setActive((current) => (current === next ? current : next));
    };
    const onFontsReady = () => {
      if (disposed) return;
      const hashId = findNavId(window.location.hash.slice(1));
      const candidate: NavSection | "" =
        travelingTo.current || hashId || lastNavTarget;
      if (candidate) {
        const target = document.getElementById(candidate);
        const top = target?.getBoundingClientRect().top;
        const line = lineFor();
        if (
          target &&
          top !== undefined &&
          top > line &&
          top <= line + 96 &&
          (travelingTo.current === candidate ||
            ((lastNavTarget === candidate || hashId === candidate) &&
              Math.abs(window.scrollY - lastNavScrollY) < 8))
        ) {
          setActive((current) => (current === candidate ? current : candidate));
          return;
        }
      }
      sync();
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
    const navigate = (id: NavSection | "") => {
      travelingTo.current = id;
      lastNavTarget = id;
      lastNavScrollY = window.scrollY;
      kick();
    };
    startNavigation.current = navigate;
    const onHash = () => {
      navigate(findNavId(window.location.hash.slice(1)) ?? "");
    };
    if (window.location.hash) onHash();
    else sync();
    document.fonts?.ready.then(onFontsReady);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("hashchange", onHash);
    return () => {
      disposed = true;
      startNavigation.current = null;
      window.cancelAnimationFrame(frame);
      window.clearInterval(poll);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("hashchange", onHash);
    };
  }, []);
  return (
    <>
      <SkipLink />
      <SiteHeader
        mode="home"
        activeSection={active}
        onNavigate={(id) => startNavigation.current?.(id)}
      />
      <main id="main" tabIndex={-1}>
        <section id="home" className="hero shell" aria-labelledby="hero-name">
          <div className="hero-copy">
            <div className="hero-identity">
              <p className="eyebrow">{profile.title}</p>
              <h1 id="hero-name">{profile.name}</h1>
            </div>
            <p className="hero-statement">
              I build AI for <span>work that needs checking.</span>
            </p>
            <p className="hero-focus">LangGraph, RAG, and evaluation</p>
            <p className="hero-description">
              I connect models to records, tools, and review workflows. My
              projects span medical coding, financial analytics, document
              intelligence, and browser automation.
            </p>
            <div className="hero-actions">
              <a className="button primary" href="#portfolio">
                Explore my work <IconAnchorDown />
              </a>
              <a className="button" href="#contact">
                Let’s talk <IconInternalArrow />
              </a>
            </div>
            <p className="location">
              <span>{profile.location}</span>
              <strong>
                {currentRole.title} at {currentRole.company}
              </strong>
            </p>
          </div>
          <div className="hero-portrait">
            <div className="portrait-frame">
              <img src={portrait} alt={profile.name} width="600" height="600" />
            </div>
          </div>
          <div className="hero-proof">
            <div className="hero-proof-item">
              <strong>{profile.experience}</strong>
              <span>Engineering and applied AI experience</span>
            </div>
            <a
              className="hero-proof-item hero-proof-link"
              href={workPath("medcodex")}
            >
              <strong>~{medCodexEfficiency}</strong>
              <span>
                Medical-coding workflow efficiency gain at Nobility RCM (private
                baseline)
              </span>
            </a>
            <a
              className="hero-proof-item hero-proof-link"
              href={workPath("qwen-image-lora")}
            >
              <strong>{recognition.place}</strong>
              <span>{recognition.title}</span>
            </a>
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
                Mental wellbeing, job search, financial analytics, document
                intelligence, and model training.
              </p>
            </div>
            <a className="text-link" href="/work/">
              Browse all eight projects <IconInternalArrow />
            </a>
          </div>
          {workGroupEntries.map(([id, label]) => (
            <div className="work-home-group" data-group={id} key={id}>
              <h3 className="work-home-group-title">{label}</h3>
              <div className="work-home-grid">
                {workProjects
                  .filter((project) => project.group === id)
                  .map((project) => (
                    <WorkCard
                      key={project.slug}
                      project={project}
                      featured={featuredSlugs.has(project.slug)}
                      headingTag="h4"
                    />
                  ))}
              </div>
            </div>
          ))}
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
              <h2 id="career-title">Experience, in practice</h2>
            </div>
            <a className="text-link" href={profile.resume} download>
              Download full Resume <IconDownload />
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
                  {role.company === currentRole.company && (
                    <p className="role-links">
                      <span>Case studies:</span>
                      <a className="text-link" href={workPath("prism")}>
                        Prism <IconInternalArrow />
                      </a>
                      <a className="text-link" href={workPath("medcodex")}>
                        MedCodex <IconInternalArrow />
                      </a>
                    </p>
                  )}
                </div>
              </article>
            ))}
          </div>
          <div className="recognition">
            <article className="recognition-card-linked">
              <p className="eyebrow">Recognition</p>
              <h3>
                <a href={workPath("qwen-image-lora")}>
                  {recognition.place} — {recognition.title}{" "}
                  <IconInternalArrow />
                </a>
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
              <h2 id="skills-title">From orchestration to operations</h2>
              <p className="work-section-intro">
                The tools behind the work, organized by what they enable.
              </p>
            </div>
          </div>
          <div className="skills-grid">
            {skills.map((group) => (
              <article key={group.title}>
                <h3>{group.title}</h3>
                <p>{group.description}</p>
                <ul className="tags" role="list">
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
      <SiteFooter mode="home" />
    </>
  );
}
