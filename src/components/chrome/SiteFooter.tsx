import { profile } from "../../data/profile.ts";

export type SiteFooterProps = {
  mode: "home" | "work";
};

export default function SiteFooter({ mode }: SiteFooterProps) {
  return (
    <footer className="shell site-footer">
      <a
        className="wordmark"
        href={mode === "home" ? "#home" : "/"}
        aria-label="rayyan.ai — Rayyan Ahmed home"
      >
        rayyan<span>.ai</span>
      </a>
      <p>© 2026 Rayyan Ahmed</p>
      <div className="footer-links">
        <a href={profile.github} target="_blank" rel="noopener noreferrer">
          GitHub
        </a>
        <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">
          LinkedIn
        </a>
        <a href={mode === "home" ? "#contact" : "/#contact"}>Contact</a>
      </div>
    </footer>
  );
}
