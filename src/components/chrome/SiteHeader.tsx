import { profile } from "../../data/profile.ts";
import { IconDownload } from "./Icons.tsx";

export type NavSection =
  "portfolio" | "professional-experience" | "skills" | "contact";

export type SiteHeaderProps = {
  mode: "home" | "work";
  activeSection?: NavSection | "";
  onNavigate?: (id: NavSection) => void;
};

const navItems: {
  id: NavSection;
  label: string;
  homeHref: string;
  workHref: string;
}[] = [
  {
    id: "portfolio",
    label: "Work",
    homeHref: "#portfolio",
    workHref: "/work/",
  },
  {
    id: "professional-experience",
    label: "Experience",
    homeHref: "#professional-experience",
    workHref: "/#professional-experience",
  },
  {
    id: "skills",
    label: "Skills",
    homeHref: "#skills",
    workHref: "/#skills",
  },
  {
    id: "contact",
    label: "Contact",
    homeHref: "#contact",
    workHref: "/#contact",
  },
];

export default function SiteHeader({
  mode,
  activeSection,
  onNavigate,
}: SiteHeaderProps) {
  return (
    <header className="site-header">
      <div className="shell header-inner">
        <a
          className="wordmark"
          href={mode === "home" ? "#home" : "/"}
          aria-label="rayyan.ai — Rayyan Ahmed home"
        >
          rayyan<span>.ai</span>
        </a>
        <nav aria-label="Main navigation">
          {navItems.map(({ id, label, homeHref, workHref }) => (
            <a
              key={id}
              href={mode === "home" ? homeHref : workHref}
              aria-current={
                mode === "work"
                  ? id === "portfolio"
                    ? "page"
                    : undefined
                  : activeSection === id
                    ? "location"
                    : undefined
              }
              onClick={
                mode === "home" && onNavigate
                  ? (event) => {
                      if (
                        event.button === 0 &&
                        !event.metaKey &&
                        !event.ctrlKey &&
                        !event.shiftKey &&
                        !event.altKey
                      ) {
                        onNavigate(id);
                      }
                    }
                  : undefined
              }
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
          Resume <IconDownload />
        </a>
      </div>
    </header>
  );
}
