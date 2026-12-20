# Codebase File Map & Architecture Reference (`R:\Repo\react-portfolio`)

> **Repository:** `R:\Repo\react-portfolio` (`rayyan_portfolio` v1.0.1, branch `main`)  
> **Live Site:** `https://rayyan-portfolio-mu.vercel.app/`  
> **Companion Docs:**  
> - Consolidated Critical Review: [`./portfolio-critical-review.md`](./portfolio-critical-review.md)  
> - Grok CLI Review & Plan Stress-Test Archive: [`./grok-cli-review-summary.md`](./grok-cli-review-summary.md)  
> - Prior Design Notes: [`./portfolio-trends-2026.md`](./portfolio-trends-2026.md)  
> - Implementation Plan: [`./superpowers/plans/2026-12-19-portfolio-redesign-and-fixes.md`](./superpowers/plans/2026-12-19-portfolio-redesign-and-fixes.md)

---

## 1. Architecture Overview & Non-Negotiable Invariants

- **Tech Stack:** React 18.2 + TypeScript 5.0 + Vite 8.3 (MPA mode, `appType: "mpa"`) + `react-icons/fi` + Playwright 1.64 + `@axe-core/playwright` 4.14 + Prettier 3.9. Requires Node.js `>= 22.12.0`.
- **Dual-Entry Rendering Architecture:**
  - **Homepage (`/`):** Client-hydrated React SPA mounted from `index.html` → `src/main.tsx` → `src/App.tsx` (imports `src/index.css`, `src/work/work.css`, `src/components/contact/contact.tsx`, `src/work/WorkCard.tsx`). Includes `<noscript>` fallback linking to `/work/`.
  - **Work Index (`/work/`) & 8 Case Studies (`/work/<slug>/`):** **100% zero-JavaScript static HTML** rendered at build/dev time via `renderToStaticMarkup(createElement(WorkPage, { project }))` inside `vite.config.ts` (`transformIndexHtml`) injecting into `work/index.html` and `work/<slug>/index.html`.
- **Hard Architectural Invariants Enforced by Existing Tests:**
  1. **Zero `<script>` tags on `/work/` and `/work/<slug>/`:** Enforced by `tests/build/site.test.mjs:80` (`assert.doesNotMatch(html, /<script\b/, path)`) and `tests/e2e/work.spec.ts:135` (`javaScriptEnabled: false`). All case-study interactivity **must use native HTML + CSS** (no client React hooks or hydration scripts on `/work/*`).
  2. **Contact focus retention during sending:** `src/components/contact/contact.tsx` intentionally uses `readOnly={state === "sending"}` and `aria-disabled={state === "sending" || undefined}` (instead of native `disabled` on inputs/buttons) so keyboard focus stays on the submit button across `sending → error/timeout → retry` (`tests/e2e/portfolio.spec.ts:226-234`, `305-311`). Preserve this focus contract when improving visual states.
  3. **Circular portrait constraint:** Per [`docs/portfolio-trends-2026.md`](./portfolio-trends-2026.md) (line 45), `src/assets/my-logo.webp` has black corners that would expose in a square crop — **keep the portrait circular**.
  4. **Canonical trailing-slash URLs & redirects:** `vercel.json` sets `"trailingSlash": true` and permanent redirect `/resume.pdf` → `/Rayyan_Ahmed_AI_Engineer_Resume.pdf`; `vite.config.ts` issues `308` redirects for `/work` and `/work/<slug>` without trailing slashes.
  5. **Automated quality gate (`.github/workflows/verify.yml`):**
     ```sh
     npm run typecheck      # tsc --noEmit
     npm run format:check   # prettier --check src index.html work vite.config.ts playwright.config.ts tests
     npm run build          # tsc && vite build
     npm run test:build     # node --test tests/build/site.test.mjs
     npm test               # playwright test (desktop 1440x900, mobile iPhone 13, email-configured)
     ```

---

## 2. Complete Repository File Inventory

### Application Source (`src/`)
| File | Size | Responsibility |
| --- | ---: | --- |
| `src/main.tsx` | 251 B | React 18 root mount for homepage (`index.html`), loads `App.tsx` and `index.css`. |
| `src/vite-env.d.ts` | 38 B | Vite client type declarations. |
| `src/App.tsx` | 12.5 KB | Homepage SPA: `Skip to content`, sticky header (`Work · Experience · Skills · Contact` + `Resume ↓`) with scroll-spy, Hero (portrait + 3 proof stats), `Selected work` (`workProjects.slice(0, 4)` + `slice(4, 7)`), `How I work`, `Experience, in practice.` (timeline + `Recognition` + `Education`), `From orchestration to operations.` (4-quadrant Skills), `<Contact />`, and icon footer (`© Year Rayyan Ahmed`). |
| `src/components/contact/contact.tsx` | 9.4 KB | Contact section + 6-state machine (`idle`, `sending`, `draft`, `success`, `error`, `unconfirmed`), Formspree POST with 15s `AbortController` timeout, `mailto:` draft builder (`maxDraftUrlLength = 1800`), full-draft textarea fallback, `Copy email` / `Copy draft`, `role="status"` & `role="alert"` regions. |
| `src/data/profile.ts` | 4.4 KB | Grounded career & contact data (`profile`, `recognition`, `education`, `medCodexEfficiency`, `currentRole`, `roles`, `skills`). Source of truth: `Rayyan_Ahmed_AI_Engineer_Resume.docx` (Nov 2026). |
| `src/data/work.ts` | 18.9 KB | All 8 `WorkProject` entries (`solace-ai`, `auto-apply-ai`, `prism`, `medcodex`, `veridoc`, `usd-volatility-forecasting`, `qwen-image-lora`, `linkedin-mcp`), `workGroups`, `Evidence` union (historical `sequence` superseded by dedicated zero-JS evidence modules in Tasks 6B/6C/7), external GitHub/Hugging Face/resume URLs, and `workPath()`. |
| `src/work/WorkPage.tsx` | 7.4 KB | Static-markup renderer for `/work/` (`WorkIndex`) and `/work/<slug>/` (`CaseStudy`), plus separate hand-coded header (omits `Skills`; drops `aria-current` on case studies) and separate `work-footer` (text links, no copyright). |
| `src/work/WorkCard.tsx` | 1.9 KB | Project card shared by Home and `/work/`. Renders decorative pastel/dark preview diagram when `featured={true}` and hides tech stack `.tags` when `featured={true}` (`!featured && <ul className="tags">`). |
| `src/work/ProjectEvidence.tsx` | 4.8 KB | Zero-JS HTML/CSS evidence dispatcher: historical `<details name="workflow-steps">` accordion (`sequence`) was superseded by dedicated zero-JS evidence modules in Tasks 6B/6C/7 alongside CSS `:has()` radio invoice (`document`), custom drift bar chart (`forecast`), stat grid (`inventory`), and JSON contract (`contract`). |
| `src/index.css` | 12.0 KB | Global design tokens (`#0b1018`, `#101823`, `#82e6c4`, `#a9b4c4`, `Instrument Sans`, `Instrument Serif`, `JetBrains Mono`), sticky header, `.skip-link`, Hero, About, Timeline, Recognition, Skills, Contact, Footer, responsive breakpoints (`≤1000px`, `≤640px`), reduced motion. |
| `src/work/work.css` | 12.0 KB | Work cards, featured card preview motifs (`mobile`, `run`, `ledger`, `review`), Work hero & groups, Case-study body/notes/sources/pagination, `.evidence` motif color variables (`--proof-ink`, `--proof-wash`), accordion, Veridoc `:has()` highlights, drift meter, inventory grid, responsive rules (`≤850px`, `≤640px`). |
| `src/assets/my-logo.webp` | 54.2 KB | Circular hero headshot image (`600 × 600`; black corners require circular mask). |

### HTML Entry Points & Static Assets (`index.html`, `work/`, `public/`)
| File | Size | Responsibility |
| --- | ---: | --- |
| `index.html` | 3.5 KB | Homepage MPA entry with canonical URL, OG/Twitter tags, `Person` JSON-LD, Google Fonts, `<noscript>` fallback, and `/src/main.tsx`. |
| `work/index.html` | 814 B | Static HTML shell for `/work/` (`<!-- WORK_CONTENT -->` placeholder replaced by `vite.config.ts`). |
| `work/solace-ai/index.html` | 814 B | Static HTML shell for `/work/solace-ai/`. |
| `work/auto-apply-ai/index.html` | 814 B | Static HTML shell for `/work/auto-apply-ai/`. |
| `work/prism/index.html` | 814 B | Static HTML shell for `/work/prism/`. |
| `work/medcodex/index.html` | 814 B | Static HTML shell for `/work/medcodex/`. |
| `work/veridoc/index.html` | 814 B | Static HTML shell for `/work/veridoc/`. |
| `work/usd-volatility-forecasting/index.html` | 814 B | Static HTML shell for `/work/usd-volatility-forecasting/`. |
| `work/qwen-image-lora/index.html` | 814 B | Static HTML shell for `/work/qwen-image-lora/`. |
| `work/linkedin-mcp/index.html` | 814 B | Static HTML shell for `/work/linkedin-mcp/`. |
| `public/Rayyan_Ahmed_AI_Engineer_Resume.pdf` | 121.2 KB | Canonical downloadable PDF résumé. |
| `public/social-preview.png` | 439.5 KB | Shared `1200 × 630` Open Graph / Twitter preview PNG. |
| `public/favicon.ico` | 4.3 KB | Site favicon. |
| `public/robots.txt` | 84 B | Crawler directives referencing sitemap. |
| `public/sitemap.xml` | 898 B | Canonical XML sitemap listing `/` + `/work/` + all 8 `/work/<slug>/` URLs. |

### Tests, Build & Configuration
| File | Size | Responsibility |
| --- | ---: | --- |
| `vite.config.ts` | 3.7 KB | Vite MPA config, `308` trailing-slash alias middleware, `renderToStaticMarkup` HTML + SEO/OG meta injection for all 9 `/work*` entries. |
| `playwright.config.ts` | 1.1 KB | Playwright config launching isolated Vite dev servers on `:4180` (unconfigured draft mode) and `:4181` (Formspree test ID) across `desktop` (`1440×900`), `mobile` (`iPhone 13` Chromium), and `email-configured`. |
| `tests/e2e/portfolio.spec.ts` | 18.6 KB | Homepage E2E suite: nav scroll-spy, résumé PDF magic-bytes check, axe-core WCAG 2.2 AA scan, native/whitespace form validation, keyboard skip-link, mobile reflow (`320–1440px`), Formspree retry/timeout/long-draft/clipboard tests, social-preview PNG dimension check. |
| `tests/e2e/work.spec.ts` | 7.2 KB | Work & case-study E2E suite: homepage-to-work routing, all 8 slugs direct HTML/title/canonical/axe-core checks at `320px`, Veridoc keyboard radio & Auto Apply accordion checks, `javaScriptEnabled: false` Prism walkthrough, case pagination keyboard order. |
| `tests/build/site.test.mjs` | 5.2 KB | Production `vite preview` smoke test verifying 200 status, canonical/OG tags, asset MIME types, **zero `<script>` tags on `/work*`**, `308` redirects, `404` unknown slug, `sitemap.xml`, `vercel.json` redirect, and résumé PDF bytes. |
| `package.json` / `package-lock.json` | 953 B / 64 KB | Scripts (`dev`, `build`, `preview`, `test`, `test:build`, `typecheck`, `format:check`) and locked deps. |
| `tsconfig.json` | 566 B | Strict TS config (`noEmit`, `jsx: "react-jsx"`, `include: ["src", "vite.config.ts"]`). |
| `vercel.json` | 232 B | Vercel `trailingSlash: true` and `/resume.pdf` permanent redirect. |
| `.github/workflows/verify.yml` | 483 B | GitHub Actions CI running typecheck, format check, build, build smoke test, and Playwright suite on push/PR. |
| `.env.example` / `.env.local` | 89 B / 32 B | Formspree environment variable template (`VITE_FORMSPREE_FORM_ID`) and local override (gitignored). |
| `.gitignore` / `LICENSE` / `README.md` | — | Repo ignores, license, and local dev/verification guide. |

### Documentation & Résumé Reference Assets
| File | Size | Responsibility |
| --- | ---: | --- |
| `docs/portfolio-trends-2026.md` | 5.9 KB | Prior December 2026 design/content research notes and circular-portrait decision. |
| `docs/codebase-file-map.md` | *(this file)* | Full codebase inventory, exact defect-to-code mapping, and Task 0 lock table. |
| `docs/portfolio-critical-review.md` | — | Consolidated Gemini + Grok 4.7 critical review across all 96 screenshots. |
| `docs/grok-cli-review-summary.md` | — | Grok CLI 4-batch visual review & plan stress-test archive. |
| `docs/superpowers/plans/2026-12-19-portfolio-redesign-and-fixes.md` | — | Codebase-grounded 10-task implementation plan. |
| `Rayyan_Ahmed_AI_Engineer_Resume.docx` | 21.4 KB | Editable November 2026 résumé source of truth. |
| `archive/resumes/*` | — | Archived 2025/2026 résumé versions (`Resume 2025.md`, `Rayyan_Ahmed_Resume 2026.{docx,pdf}`). |

> **Workspace Housekeeping Note:** `git status` currently shows uncommitted edits across the repo (`src/`, `work/`, `tests/`, `docs/`, `archive/`) plus a stray empty/untracked top-level `undefined/` directory — commit or inspect working-tree state before branching for Task 1.

---

## 3. Exact Defect-to-Code Root-Cause Mapping

| Review Defect | Exact File & Lines | Observed Root Cause in Code |
| --- | --- | --- |
| Mobile `Skip to content` overlaps scrolled sections & contact links | `src/index.css:213-225` | `.skip-link { position: fixed; top: 10px; left: 16px; transform: translateY(-160%); }` reveals on `:focus` (not `:focus-visible`) at fixed viewport `top: 10px` over scrolled sections. |
| Home omits `LinkedIn MCP` (7 of 8) & puts `Veridoc` in different group than `/work/` | `src/App.tsx:234-246` | Hard-codes `workProjects.slice(0, 4)` + `workProjects.slice(4, 7)` (silently dropping index `7` = `linkedin-mcp`) and uses custom heading `"Document intelligence, forecasting & model training"` instead of `workGroups`. |
| Featured Home cards hide stack pills | `src/work/WorkCard.tsx:47-53` | Condition `{!featured && (<ul className="tags">...)}` hides technology tags on the top 4 featured cards. |
| `Skills` missing from `/work*` nav; `Work` inactive on case studies; two different footers | `src/work/WorkPage.tsx:192-225` vs. `src/App.tsx:126-161, 350-376` | Separate hand-coded header (omits `Skills`; sets `aria-current={project ? undefined : "page"}`) and separate `work-footer` (no copyright, text links vs. icon socials). |
| Contact states: `↗` on `Sending…`, duplicate caption, Formspree contradiction, `"We"` pronoun, unframed alerts, timeout primary CTA | `src/components/contact/contact.tsx:202-281` + `src/index.css:522-540` | `<FiArrowUpRight>` stays unconditional on submit button (line 217); `"Sending your message…"` repeats button in mint (line 231); `#contact-note` stays `"Your message is submitted through Formspree"` during errors (line 204); line 244 writes `"We couldn’t confirm delivery."`; `Copy draft` + `Open email draft` sit in plain vertical grid (`.email-draft`). |
| Detached `↗` outside underline on `Sources` & text links | `src/index.css:373-382` | `.text-link { display: inline-flex; gap: 12px; text-decoration: underline; }` separates SVG icon from underlined text by `12px`. |
| `Qwen-Image LoRA` (`published`) shares cream badge color with `Prism` (`synthetic`) | `src/work/work.css:379-404, 420-425` | `.evidence-label` inherits `--proof-wash` from `data-motif`, and `[data-motif="ledger"]` (Prism) + `[data-motif="model"]` (Qwen) share `#ede2c6`. |
| Exclusive `<details>` accordion hides earlier steps on Prism, MedCodex, Auto Apply, Solace | `src/work/ProjectEvidence.tsx:28-42` | `<details name="workflow-steps" open={index === 0}>` enforces mutually exclusive collapse across all 4 `sequence` projects. |
| Veridoc mobile `+23px` layout shift & bottom clip | `src/work/ProjectEvidence.tsx:58-60` + `src/work/work.css:508-516` | `<strong>{line.value}</strong> <span>{line.detail}</span>` sits inline so longer dates/labels wrap `"block"` onto line 2 on `390px`. |
| USD Volatility Week 3 (`0.18`) unexplained yellow, no `0.25` marker, missing `Prometheus`/`Grafana` | `src/work/ProjectEvidence.tsx:78-105` + `src/data/work.ts:309-334` | Native `<meter min={0} max={0.4} low={0.15} high={0.25} optimum={0}>` bakes in unstated `low={0.15}` yellow zone with no vertical `0.25` track marker; `stack` array omits `Prometheus` and `Grafana`. |
| Qwen mobile 1×6 stack overflows viewport & clips `"directly."` | `src/work/work.css:682-684` | `@media (max-width: 640px) { .model-inventory { grid-template-columns: 1fr; } }` stacks all 6 facts single-column. |
| Mobile case pagination vertically misaligned | `src/work/work.css:332-339` | `.case-navigation { align-items: center; }` vertically centers shorter 1-line link against taller 2-line sibling. |
| 2-line case H1 (`USD Volatility`) tight vertical crowding | `src/work/work.css:229-235` | `.work-hero h1 { line-height: 0.94; }` crowds descenders (`y`) into line 2 (`F`). |
| Case-study tech pills flip parent (desktop Col 1 vs. mobile Col 3) | `src/work/WorkPage.tsx:117-139` | `<ul className="tags">` sits after `.case-notes` (3-col grid on desktop, 1-col stack on mobile), landing under Col 1 on desktop and Col 3 on mobile. |
| Hero duplicate `"Islamabad"`, green status dot, untethered `~40%`/`Third prize`, mobile portrait slice | `src/App.tsx:165-216` + `src/index.css:226-336, 609-645` | City printed in both `.hero-focus` (line 174) and `.location` (line 190); `.status-dot` (line 166); `.hero-proof` uses plain `<div>` instead of links (lines 201-216); mobile stacks 240px portrait above `.hero-proof` right at `y=844`. |

---

## 4. Existing External Source URLs (Already Verified in `src/data/work.ts` & `src/work/WorkPage.tsx`)

| Project | Verified Source URLs |
| --- | --- |
| **Solace AI** | `https://github.com/Rayyan9477/Solace-AI` · `https://github.com/Rayyan9477/Solace-AI-Mobile` |
| **Auto Apply AI** | `https://github.com/Rayyan9477/AutoApply-AI-Agentic-Browser-Automation-for-Job-Search` |
| **Prism** | `/Rayyan_Ahmed_AI_Engineer_Resume.pdf` (Private enterprise work — Nobility RCM) |
| **MedCodex** | `/Rayyan_Ahmed_AI_Engineer_Resume.pdf` (Private enterprise work — Nobility RCM) |
| **Veridoc** | `https://github.com/Rayyan9477/Agentic-Document-Extraction-PDF/blob/main/docs/PRODUCT_OVERVIEW.md` · `.../docs/STATUS.md` |
| **USD Volatility** | `https://github.com/Rayyan9477/MLOps-Pipeline-for-USD-Forecasting` |
| **Qwen-Image LoRA** | `https://huggingface.co/RayyanAhmed9477/qwen-image-2512-lora-advertisement#showcase-gallery` · `https://huggingface.co/datasets/RayyanAhmed9477/pexels-advertisement-photography` · `https://github.com/Rayyan9477/Rayyan9477/blob/main/assets/achievements/qwen-image-third-prize-leaderboard.png` |
| **LinkedIn MCP** | `https://github.com/Rayyan9477/linkedin_mcp` |
| **Earlier experiments** | `https://github.com/Rayyan9477/ocr-app` · `https://github.com/Rayyan9477/speech_emotion_classification` |

---

## 5. Task 0 Decision & Repo-Fact Lock Table *(Locked December 20, 2026)*

> Grounded directly in `R:\Repo\react-portfolio` source files and canonical résumé `public/Rayyan_Ahmed_AI_Engineer_Resume.pdf` (November 2026). External repos/HF images not present inside this workspace are explicitly marked `unavailable` to prevent any fabricated claims or placeholder imagery.

| Key | Locked Value | Source / Ruling |
| --- | --- | --- |
| `HOME_PROJECT_SET` | `all-8` grouped identically to `workGroups` (featured top-4 motifs preserved for top-tier cards or unified with stack pills; all 8 reachable directly from Home) | Locked default; eliminates silent 7-of-8 LinkedIn MCP omission & Veridoc group split |
| `RESUME_SPELLING` | `Resume` (unaccented everywhere, matching header CTA) | Locked default; removes `Resume` vs. `résumé` drift |
| `HEADING_PUNCTUATION` | No trailing period on section H2s (`Selected work`, `How I work`, `Experience, in practice`, `From orchestration to operations`, `Have a problem worth solving?`) | Locked default; `portfolio.spec.ts:41,79,355` updated intentionally |
| `DOMAIN_VOCABULARY` | `financial analytics`, `document intelligence`, `mental wellbeing` | Locked default across Hero, Selected work, How I work, and case studies |
| `UNIFIED_FOOTER` | `rayyan.ai` \| `© 2026 Rayyan Ahmed` \| `GitHub · LinkedIn · Contact` | Locked default across `/`, `/work/`, and `/work/<slug>/` |
| `CONTACT_EMAIL` | `rayyanahmed265@yahoo.com` | Verified in `public/Rayyan_Ahmed_AI_Engineer_Resume.pdf` (keep unchanged) |
| `ENTERPRISE_COPY_VOICE` | Hybrid first-person (`I built...` + `AI Engineer · Nobility RCM` + `(private baseline / methodology)`) while preserving explicit `Synthetic example` & `Private enterprise work` badges | Locked recommended hybrid |
| `EARLY_ROLE_LABELS` | `omit` (keep exact résumé titles `Data Analyst` at `OZIBOOK Tech Solutions` and `Data Scientist (Machine Learning)` at `Digital Empowerment Networks`) | Verified in `Rayyan_Ahmed_AI_Engineer_Resume.pdf` (no internship/contract label on résumé; do not fabricate) |
| `SKILLS_VERIFICATION` | Keep `Harness Engineering` and `Deep Agents` in `src/data/profile.ts` | Verified verbatim on `Rayyan_Ahmed_AI_Engineer_Resume.pdf` under `Generative AI & Agentic Systems` |
| `USD_ROUTE_SLUG_AND_TITLE` | Keep route slug `/work/usd-volatility-forecasting/` unchanged (preserves sitemap/URLs); update display title to `EUR/USD Volatility Forecasting MLOps` | Eliminates `USD` vs. `EUR/USD` naming split without breaking existing URLs |
| `QWEN_COMPARISON_IMAGES` | `unavailable` locally (no comparison PNGs inside `R:\Repo\react-portfolio`; assert zero placeholder `<img>` elements; promote prominent link-out CTA to Hugging Face showcase gallery + archived leaderboard in hero & evidence card; reconcile `LoRA`/`DoRA` copy explaining DoRA is a LoRA variant used in the run) | Zero-fabrication ruling (add local images in a follow-up once user drops files into `public/work/qwen/`) |
| `SOLACE_SCREEN_CAPTURES` | `unavailable` locally (no React Native screenshots inside `R:\Repo\react-portfolio`; assert zero placeholder/fake phone `<img>` elements; render structured zero-JS repository layer & surface map grounded strictly in existing `Solace-AI` / `Solace-AI-Mobile` facts + honest AI/Chat scope note) | Zero-fabrication ruling |
| `VERIDOC_SOURCE_VIEW_AND_STATUS` | Real Source View image `unavailable` locally; preserve 3-radio zero-JS synthetic invoice (`Invoice number`, `Issue date`, `Invoice total`), align `The problem` & `Scope & outcome` strictly to those 3 traced fields (remove unshown subtotal/confidence demo claims), keep `Product overview` + `Implementation status` + explicit `GitHub repository` link to `https://github.com/Rayyan9477/Agentic-Document-Extraction-PDF` | Zero-fabrication ruling |
| `USD_VOLATILITY_FACTS` | Real Grafana/MLflow image `unavailable` locally; drift metric remains `unnamed` (keep honest `"Example drift scores"` label); `Local`/`Hosted` per-chip tags `tags_forbidden` (no unverified per-tool split); hosted URL `unavailable`; always render drawn `0.25` threshold marker, `0.00–0.40` scale, explicit text status for Weeks 1–4, and add `Prometheus` + `Grafana` to `stack` | Zero-fabrication ruling |
| `AUTO_APPLY_REPO_ENUMS` | Repo source not local; use ONLY verified labels from `src/data/work.ts` & `Rayyan_Ahmed_AI_Engineer_Resume.pdf` (`live mode: off`, `Status: simulated`, `No application was submitted`, `Review checkpoint`, `CAPTCHA/2FA handoff`, `Browser Use`, `Playwright`, `LiteLLM`, `Bedrock`, `FAISS`, `Redis`, `WebSocket streaming`) — zero invented enum strings | Verified from résumé + `src/data/work.ts` |
| `LINKEDIN_MCP_SCHEMA_FACTS` | Repo source not local; keep documented `search_jobs` parameters (`keywords`, `remote`) and simplified fictional response, explicitly annotate simplified fixture scope, narrow `"related LinkedIn data"` copy to match `search_jobs` discovery scope, and link directly to `/work/auto-apply-ai/` | Zero-fabrication ruling |
| `PRISM_MEDCODEX_CONTEXT` | Employer verified on résumé (`AI Engineer · Nobility RCM`, `Mar 2025 — Present`); solo/team split `omit`; MedCodex résumé verifies `AI observability` alongside `audit trail compliance` and `"shifting the team from manual drafting to reviewing and refining AI-generated coding outputs"` — substantiate `AI observability` explicitly in MedCodex prose | Verified in `Rayyan_Ahmed_AI_Engineer_Resume.pdf` |
| `EARLIER_EXPERIMENTS_FACTS` | `label_as_earlier_repositories` (keep honest GitHub links without fabricating unseen repo summaries) | Zero-fabrication ruling |
