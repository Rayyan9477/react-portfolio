# Rayyan Ahmed Portfolio Redesign & Fixes Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Resolve all P0 responsive, accessibility, and contact-state defects in `R:\Repo\react-portfolio`, unify site-wide chrome/taxonomy/epistemic badges, and upgrade all eight case studies into domain-specific, verifiable Generative AI engineering evidence while preserving the dark-editorial aesthetic, zero-JS `/work/*` architecture, and strict epistemic honesty.

**Architecture:** Extract shared zero-JS-compatible React markup components (`src/components/chrome/SiteHeader.tsx`, `SiteFooter.tsx`, `SkipLink.tsx`, `Icons.tsx`, `src/work/ProvenanceBadge.tsx`) usable identically by both the client-mounted Homepage (`src/App.tsx`) and static-rendered MPA Work pages (`vite.config.ts` → `renderToStaticMarkup(WorkPage)`). Split `src/data/work.ts` into per-slug modules under `src/data/projects/<slug>.ts` re-exported by `src/data/work.ts` so case-study tasks never conflict. Keep all `/work/` and `/work/<slug>/` interactivity **100% zero-JavaScript HTML + CSS** to preserve the enforced `tests/build/site.test.mjs:80` invariant.

**Tech Stack:** React 18.2, TypeScript 5.0, Vite 8.3 MPA (`renderToStaticMarkup`), `react-icons/fi`, Playwright 1.64 (`desktop`, `mobile`, `email-configured`), `@axe-core/playwright` 4.14, Node test runner (`tests/build/site.test.mjs`), Prettier 3.9, Lighthouse.

**Spec & References:**
- Critical Review: [`docs/portfolio-critical-review.md`](../../portfolio-critical-review.md)
- Codebase Map & Root-Cause Index: [`docs/codebase-file-map.md`](../../codebase-file-map.md)
- Grok CLI Review & Plan Stress-Test Archive: [`docs/grok-cli-review-summary.md`](../../grok-cli-review-summary.md)
- Prior Design Notes: [`docs/portfolio-trends-2026.md`](../../portfolio-trends-2026.md)

---

## Global Constraints

- **Preserve architecture & existing CI invariants (do not break):**
  - **Zero `<script>` tags on `/work/` and all 8 `/work/<slug>/` routes** (`tests/build/site.test.mjs:80` + `tests/e2e/work.spec.ts:135`). All evidence widgets on `/work/*` MUST work via native HTML + CSS with zero client JS hydration.
  - **Preserve Contact focus-retention contract:** Keep `readOnly={state === "sending"}` and `aria-disabled={state === "sending" || undefined}` (instead of native `disabled`) in `src/components/contact/contact.tsx` so keyboard focus remains on the submit button across `sending → error/unconfirmed → retry` (`tests/e2e/portfolio.spec.ts:226-234`, `305-311`). Style `[readOnly]` inputs visually muted.
  - **Keep portrait circular:** `src/assets/my-logo.webp` has black corners (`docs/portfolio-trends-2026.md:45`) — preserve circular mask.
  - **CI gate must stay green after every task:** `npm run typecheck`, `npm run format:check`, `npm run build`, `npm run test:build`, and `npm test`.
- **Preserve visual identity & existing strengths:**
  - Keep dark midnight canvas (`#0b1018` / `#101823`), mint brand accent (`#82e6c4`), subtle top-right radial glow, `Instrument Serif` + `Instrument Sans` + `JetBrains Mono` typography, hero thesis (`"I build AI for work that needs checking."`), and contact headline (`"Have a problem worth solving?"`).
  - Preserve the **4-quadrant Skills taxonomy**, **Nobility RCM experience bullet specifics**, **Veridoc's zero-JS 3-radio synchronized highlight + page/block coordinate readout**, and **Contact draft preservation** (`Copy draft` + `Open email draft`, `maxDraftUrlLength = 1800`, Formspree privacy notice).
- **Do not invent — strict grounding gate:**
  - Never invent metrics, client names, testimonials, dates, solo/team splits, library names, hosted URLs, drift-metric names, invoice rows, confidence UI, enum literals, or placeholder screenshots.
  - Every repo-specific string or visual asset used in Tasks 3–7 **must be verified in Task 0 (`docs/codebase-file-map.md` §5)**. Where an asset or fact is marked `unavailable`, the task MUST execute its explicit non-fabricated fallback and assert zero placeholder `<img>` tags or invented claims.
- **Strict epistemic badge tokens (decoupled from `data-motif` project tint):**
  - `'published'` → surface `#103229`, border `#34D399`, text `#D1FAE5`
  - `'synthetic'` → surface `#2E2414`, border `#EAB308`, text `#FEF08A`
  - `'illustrative'` → surface `#1C2541`, border `#93C5FD`, text `#DBEAFE`
- **Locked editorial defaults (overridable in Task 0 before Task 1 starts):**
  - Spelling: `Resume` (unaccented) everywhere.
  - Section H2 punctuation: no trailing period (`Selected work`, `How I work`, `Experience, in practice`, `From orchestration to operations`, `Have a problem worth solving?` — update matching assertions in `tests/e2e/portfolio.spec.ts:41,79,355`).
  - Domain vocabulary: `financial analytics`, `document intelligence`, `mental wellbeing`.
  - Unified footer across all routes: `rayyan.ai` \| `© 2026 Rayyan Ahmed` \| `GitHub · LinkedIn · Contact`.
  - Homepage project display: **all 8 projects** grouped identically to `workGroups` (or an explicit Task 0 named 4-slug featured set — never silent 7-of-8).
- **Responsive & Accessibility Floor:**
  - Verified at **`1440 × 1000` desktop** and **`390 × 844` mobile** with zero horizontal overflow, zero mid-word clipping, `CLS ≤ 0.05`, and WCAG 2.1/2.2 AA (`@axe-core/playwright` zero violations, `≥ 4.5:1` text contrast, `≥ 3:1` UI borders).

## Review Focus

1. **Mobile skip-link occlusion after scrolled or async state transitions (`390 × 844`):** Scrolling homepage sections or cycling all 6 Contact states (`idle`/`sending`/`draft`/`success`/`error`/`unconfirmed`) must never leave `.skip-link` painted over email, LinkedIn, headings, or project eyebrows. *(Pinned to Task 1 & Task 2 Playwright tests.)*
2. **Special-character and long-body Contact `mailto:` fallback drafts:** Messages containing `&`, `?`, `%`, quotes, line breaks, or `> 1,800` URI chars (`maxDraftUrlLength`) must encode cleanly in `Open email draft` (falling back to `Open email app` + full draft textarea when over limit) while `Copy draft` copies the full unmodified text. *(Pinned to Task 2 tests.)*
3. **Zero-JS keyboard-only, focus-stability & accessible-description usability across evidence widgets:** Tab/Arrow/Enter interaction on Veridoc (`<input type="radio">`), Auto Apply AI, Prism, and MedCodex must work with `javaScriptEnabled: false` AND `true`, expose native accessible labels/descriptions, keep `document.activeElement` inside the widget, and keep `Δwindow.scrollY === 0`. *(Pinned to Tasks 6A, 6B, 7 & Task 8 tests.)*
4. **Embedded media geometry, CLS (`≤ 0.05`), and 2-line title fold stability:** Every embedded `<img>` (Qwen, Solace, USD if verified in Task 0) must declare explicit `width` and `height` attributes, graceful `alt`, and zero placeholder fallbacks; longer 2-line titles (`EUR/USD Volatility Forecasting MLOps`) and upgraded evidence modules must never regress Task 5's desktop/mobile first-screen fold or Task 1's pagination alignment. *(Pinned to Task 5, re-verified in Tasks 6A, 6C, 7 & Task 8.)*
5. **Route-level shell parity, trailing-slash redirects & deep-link anchor clearance:** Direct navigation to `/`, `/work/`, all 8 `/work/<slug>/` routes, and hash links (`/#skills`, `/#experience`, `/#contact`, `#evidence`, `#engineering`, `#sources`) must render identical header/footer chrome, keep `Work` marked `aria-current="page"` on `/work/*`, pass `tests/build/site.test.mjs`, and clear the mobile sticky header via `scroll-padding-top` / `scroll-margin-top`. *(Pinned to Task 3, Task 5 & Task 8 tests.)*

---

## Tasks

### Task 0: Working-Tree Hygiene, Decision Lock & Repo-Fact Verification

**Files:**
- Modify: `docs/codebase-file-map.md` (§5 Lock Table)
- Inspect: External repos/HF cards listed in `docs/codebase-file-map.md` §4 (if fetching verified visuals/facts) + current `git status`

**Interfaces:**
- Produces: Locked `docs/codebase-file-map.md` §5 table with zero `"Pending"` or `"Needs check"` cells, clean git branch/worktree, and verified baseline CI pass.

- [ ] **Step 1: Confirm clean starting branch/worktree and resolve untracked `undefined/` folder in `R:\Repo\react-portfolio`**
- [ ] **Step 2: Lock all user editorial decisions and populate every verified repo fact / asset path in `docs/codebase-file-map.md` §5**
  Every asset row (`QWEN_COMPARISON_IMAGES`, `SOLACE_SCREEN_CAPTURES`, `VERIDOC_SOURCE_VIEW_AND_STATUS`, `USD_VOLATILITY_FACTS`, `AUTO_APPLY_REPO_ENUMS`, `LINKEDIN_MCP_SCHEMA_FACTS`, `PRISM_MEDCODEX_CONTEXT`, `EARLIER_EXPERIMENTS_FACTS`, `SKILLS_VERIFICATION`) must be either a verified file path / verbatim repo string OR explicitly marked `unavailable`.
- [ ] **Step 3: Run full baseline verification suite**
  Run: `npm run typecheck && npm run format:check && npm run build && npm run test:build && npm test`
  Expected: All 5 baseline commands exit `0`.
- [ ] **Step 4: Commit locked `docs/codebase-file-map.md`**
  Run: `git add docs/codebase-file-map.md && git commit -m "docs: lock Task 0 decisions and verified repo-fact table"`

---

### Task 1: Fix Mobile `Skip to content` Overlap, Semantic Icons & Case Pagination Alignment

**Files:**
- Create: `src/components/chrome/SkipLink.tsx`
- Create: `src/components/chrome/Icons.tsx`
- Modify: `src/index.css:213-225, 373-382` (`.skip-link`, `.text-link`)
- Modify: `src/work/work.css:332-349` (`.case-navigation`)
- Modify: `src/App.tsx:123-125` and `src/work/WorkPage.tsx:189-191` (use shared `SkipLink`)
- Test: `tests/e2e/portfolio.spec.ts` + `tests/e2e/work.spec.ts`

**Interfaces:**
- Produces:
  - `SkipLink()` rendering `<a className="skip-link" href="#main">Skip to content</a>`
  - `IconDownload`, `IconInternalArrow`, `IconExternalArrow`, `IconAnchorDown` (`aria-hidden="true"`, consistent sizing, inline alignment without detached underline gaps).

- [ ] **Step 1: Write failing Playwright tests pinning SkipLink non-occlusion and mobile pagination top-alignment**
  - In `tests/e2e/portfolio.spec.ts`: `test("skip link never occludes scrolled mobile content and activates cleanly on keyboard focus")` — at `390 × 844`, scroll to `#portfolio`, `#skills`, `#contact` and assert `.skip-link` bounding box does not intersect any visible heading, email link, LinkedIn link, or card eyebrow; from top of page, `Tab` makes `.skip-link` visible within `y ≤ 60px`, and `Enter` focuses `#main`.
  - In `tests/e2e/work.spec.ts`: `test("mobile case pagination labels align on the same top baseline")` — on `/work/qwen-image-lora/` and `/work/veridoc/` at `390 × 844`, assert `|top(Previous case) - top(Next case)| ≤ 1px`.

- [ ] **Step 2: Run Playwright tests to verify failure**
  Run: `npx playwright test tests/e2e/portfolio.spec.ts tests/e2e/work.spec.ts --project=mobile`
  Expected: FAIL on mobile pagination alignment (`align-items: center`) and `.skip-link:focus` non-keyboard reveal behavior.

- [ ] **Step 3: Implement `SkipLink.tsx`, `Icons.tsx`, `.skip-link` `:focus-visible` clipping, `.text-link` attached-arrow spacing, and `.case-navigation { align-items: start; }`**
  - In `src/index.css`: hide `.skip-link` via clip/sr-only geometry by default and reveal strictly on `:focus-visible` pinned at `top: 8px; left: 8px; z-index: 100` (so programmatic/scroll focus never leaves it painted mid-page on mobile, while `Tab` in `portfolio.spec.ts:136` and `work.spec.ts:85` continues to trigger `:focus-visible`).
  - Tighten `.text-link` gap (`gap: 6px`) and render external arrows inside the link cleanly.
  - Set `.case-navigation { align-items: start; }` in `src/work/work.css:337`.

- [ ] **Step 4: Run full verification suite**
  Run: `npm run typecheck && npm run format:check && npm run build && npm run test:build && npm test`
  Expected: PASS across desktop, mobile, email-configured, and build smoke tests.

- [ ] **Step 5: Commit**
  Run: `git commit -m "fix: scope skip-link to focus-visible, add semantic icons, top-align mobile pagination"`

---

### Task 2: Rebuild Contact Form State Hierarchy, Recovery UX & Direct Links

**Files:**
- Modify: `src/components/contact/contact.tsx`
- Modify: `src/index.css:465-540` (Contact layout, `[readOnly]` muted styling, framed `.form-callout` states, `.email-draft` row layout, mobile email spacing)
- Test: `tests/e2e/portfolio.spec.ts` (update `"We couldn’t confirm delivery"` assertion at line 308 and expand state-hierarchy assertions)

**Interfaces:**
- Consumes: `IconExternalArrow`, `IconInternalArrow` (Task 1), `profile` (`src/data/profile.ts`)
- Produces:
  - Pure helper `buildMailtoDraft(fields, email, maxLen)` testable directly and used by `Contact`.
  - Framed visual states for all 6 internal states (`idle`, `sending`, `draft`, `success`, `error`, `unconfirmed`) using icon + container border/fill + text (never color alone), preserving `readOnly` + `aria-disabled` focus retention.

- [ ] **Step 1: Write failing Playwright tests covering all Contact states, required markers, timeout CTA priority, and special-char `mailto:` encoding**
  In `tests/e2e/portfolio.spec.ts`:
  - `test("contact ready state marks required fields, removes external arrow from submit, and shows GitHub link")`: asserts required cues on `Full name`, `Email address`, `Message`; ready submit button has no `↗`; `GitHub` link sits beside `Connect on LinkedIn`; Formspree note uses neutral phrasing (`"Messages are sent via Formspree. Please avoid sharing sensitive information."`).
  - `test("contact sending state hides arrow, avoids duplicate caption, and visually mutes readOnly inputs while preserving focus")`: button reads `Sending…` without `↗`, `aria-busy="true"` on form, inputs stay `readOnly` (visually styled dimmed), submit stays focused (`aria-disabled="true"`), no duplicate mint `"Sending your message…"` line.
  - `test("contact success state renders framed confirmation distinct from empty ready form")`: framed `[data-status="success"]` callout with check icon + `"Message sent. Thank you for reaching out."`.
  - `test("contact error and timeout use first-person voice, framed recovery callout, and timeout leads with Open email draft")`:
    - Neither state shows contradictory `"is submitted through Formspree"`.
    - Timeout uses first-person `"I couldn’t confirm delivery."` (replacing `"We couldn’t confirm delivery."`), renders `Open email draft` with primary `.button.primary` emphasis and demotes `Try again` to secondary `.button`.
    - Error renders `Try again` as primary and pairs `Copy draft` + `Open email draft` side-by-side inside a framed `[role="alert"]` callout with alert icon.
  - `test("mailto draft safely encodes &, ?, %, quotes, and newlines while preserving full Copy draft text")`.
  - `test("mobile contact spacing keeps email, Copy email, LinkedIn, and GitHub clean with zero skip-link overlap")` at `390 × 844`.

- [ ] **Step 2: Run Playwright contact tests to verify failure**
  Run: `npx playwright test tests/e2e/portfolio.spec.ts`
  Expected: FAIL on ready submit icon/required markers, sending arrow/duplicate text, success container, `"We"` pronoun, timeout CTA hierarchy, and missing GitHub link.

- [ ] **Step 3: Implement Contact state-machine UI polish in `src/components/contact/contact.tsx` and `src/index.css`**
  - Keep `readOnly={state === "sending"}` + `aria-disabled` + `maxDraftUrlLength = 1800` + existing `"Your text has been kept..."` copy.
  - Add CSS `[readOnly]` visual muting, framed `.form-callout` variants (`success`, `error`, `warning`, `draft`) with semantic `react-icons/fi` icons (`FiCheckCircle`, `FiAlertTriangle`, `FiAlertCircle`), horizontal `.email-draft-actions` row, and `GitHub` link beside `Connect on LinkedIn`.

- [ ] **Step 4: Run full verification suite**
  Run: `npm run typecheck && npm run format:check && npm run build && npm run test:build && npm test`
  Expected: All tests PASS across `desktop`, `mobile`, and `email-configured` projects (including axe-core WCAG 2.2 AA scan).

- [ ] **Step 5: Commit**
  Run: `git commit -m "fix: rebuild contact form state hierarchy, timeout CTA priority, and mobile links"`

---

### Task 3: Unify Global Header/Footer, Split Per-Slug Project Data, Epistemic Badges & `/work/` Index

**Files:**
- Create: `src/components/chrome/SiteHeader.tsx`
- Create: `src/components/chrome/SiteFooter.tsx`
- Create: `src/work/ProvenanceBadge.tsx`
- Create: `src/data/projects/{solace-ai,auto-apply-ai,prism,medcodex,veridoc,usd-volatility-forecasting,qwen-image-lora,linkedin-mcp}.ts`
- Modify: `src/data/work.ts` (re-export per-slug modules + add `provenanceType: 'published' | 'synthetic' | 'illustrative'`, `role`, `contextLabel`, `primarySource`, normalized `status`)
- Modify: `src/work/WorkPage.tsx` (adopt `SiteHeader`, `SiteFooter`, `ProvenanceBadge`; fix `/work/` mobile jump links and intro layout)
- Modify: `src/App.tsx:126-161, 350-376` (adopt shared `SiteHeader` and `SiteFooter` ONLY — leave Homepage section bodies for Task 4!)
- Modify: `src/work/work.css` (decouple `.provenance-badge[data-provenance="published|synthetic|illustrative"]` hex tokens from `data-motif`; balance `/work/` hero & mobile jump strip)
- Test: `tests/e2e/work.spec.ts` + `tests/build/site.test.mjs`

**Interfaces:**
- Consumes: `SkipLink`, `IconDownload`, `IconInternalArrow`, `IconExternalArrow`, `IconAnchorDown` (Task 1), locked `docs/codebase-file-map.md` §5
- Produces:
  - `SiteHeader({ mode: 'home' | 'work'; activeSection?: string; isWorkRoute?: boolean })` — always renders `Work`, `Experience`, `Skills`, `Contact`, and `Resume` (`IconDownload`), keeping `Work` marked `aria-current="page"` on `/work/` AND every `/work/<slug>/`.
  - `SiteFooter()` — unified `rayyan.ai` \| `© 2026 Rayyan Ahmed` \| `GitHub · LinkedIn · Contact` across all routes.
  - `ProvenanceBadge({ type, label })` using exact Global Constraints hex tokens (`#103229` / `#2E2414` / `#1C2541`).
  - Split `src/data/projects/<slug>.ts` modules so Tasks 6A, 6B, 6C, and 7 edit disjoint data files.

- [ ] **Step 1: Write failing Playwright tests for chrome parity, epistemic badge tokens on all 8 slugs, `/work/` mobile fold, and cross-route anchors**
  In `tests/e2e/work.spec.ts`:
  - `test("header and footer match identically across home, work index, and all eight case studies")`: verifies all 4 nav links (`Work`, `Experience`, `Skills`, `Contact`), `Resume` button with download icon, unified footer, and `Work` `aria-current="page"` on `/work/` AND all 8 `/work/<slug>/` routes.
  - `test("provenance badge styles map strictly to epistemic type across all eight projects")`: verifies `qwen-image-lora` uses `published` (`#103229`), `prism`/`medcodex`/`veridoc`/`usd-volatility-forecasting` use `synthetic` (`#2E2414`), and `solace-ai`/`auto-apply-ai`/`linkedin-mcp` use `illustrative` (`#1C2541`).
  - `test("mobile work index fits first complete Solace AI card cleanly above fold and states an engineering decision")`: at `390 × 844`, Solace AI's full card including `.tags` sits cleanly inside `y ≤ 844` (jump strip compact / non-duplicative), `Veridoc` is in `Enterprise workflows & documents`, and Solace AI's card description reflects an engineering decision from `Solace-AI` / `Solace-AI-Mobile`.
  - `test("navigating to Skills or Contact from /work/ lands clear below mobile header")`.

- [ ] **Step 2: Run Playwright & build tests to verify failure**
  Run: `npx playwright test tests/e2e/work.spec.ts`
  Expected: FAIL (`Skills` missing on `/work/*`, `Work` inactive on case studies, mismatched footers, Qwen/Prism cream collision, mobile `/work/` fold clip).

- [ ] **Step 3: Implement shared `SiteHeader`/`SiteFooter`, `ProvenanceBadge`, per-slug `src/data/projects/*.ts`, and `/work/` fixes**
  - Normalize `Solace AI` status from `Public project` → `Public repository`.
  - Update `Earlier experiments` per Task 0 lock (`EARLIER_EXPERIMENTS_FACTS`).
  - Verify `tests/build/site.test.mjs` still confirms **zero `<script>` tags** on `/work/` and all 8 `/work/<slug>/` pages!

- [ ] **Step 4: Run full verification suite**
  Run: `npm run typecheck && npm run format:check && npm run build && npm run test:build && npm test`
  Expected: PASS across all projects and zero `<script>` tags on `/work*`.

- [ ] **Step 5: Commit**
  Run: `git commit -m "feat: unify header/footer chrome, split per-slug project data, add epistemic badges, fix /work fold"`

---

### Task 4: Rebalance Homepage First Screen, Canonical Project Parity, Copy Consistency & Cross-Links

**Files:**
- Modify: `src/App.tsx` (Hero, Selected Work, How I work, Experience, Skills — sole owner of Homepage body)
- Modify: `src/work/WorkCard.tsx` (render stack `.tags` on featured cards too; harmonize preview luminance)
- Modify: `src/data/profile.ts` (editorial alignment, optional early-role engagement labels, verified skills per Task 0)
- Modify: `src/index.css` & `src/work/work.css` (mobile hero fold, portrait backdrop grading keeping circular crop, compact mobile Skills height, Skills dek alignment, middot spacing, readable `Data Scientist (Machine Learning)` tracking)
- Test: `tests/e2e/portfolio.spec.ts` (update heading-punctuation / `.hero-focus` tests intentionally + add new homepage assertions)

**Interfaces:**
- Consumes: `workProjects`, `workGroups` (Task 3), `IconAnchorDown`, `IconInternalArrow`, `IconDownload` (Task 1), `docs/codebase-file-map.md` §5

- [ ] **Step 1: Write failing Playwright tests for Homepage parity, mobile fold/height, deduplication, and cross-links**
  In `tests/e2e/portfolio.spec.ts`:
  - `test("homepage selected work matches canonical work groups, shows stack pills on featured cards, and includes all locked projects")`: verifies `LinkedIn MCP` is included (when `HOME_PROJECT_SET === 'all-8'`), `Veridoc` is in `Enterprise workflows & documents`, and featured cards render `.tags`.
  - `test("mobile homepage first screen does not clip portrait and stays within 6800px height budget")`: at `390 × 844`, portrait is not sliced across `y = 844` (stays circular), all 3 proof metrics sit cleanly above `y = 844` (or portrait fully inside `y ≤ 844` with stats cleanly structured), and `document.documentElement.scrollHeight ≤ 6800`.
  - `test("desktop homepage deduplicates Islamabad, removes ambiguous status dot, uses semantic arrows, and links hero proof points")`: at `1440 × 1000`, `"Islamabad"` appears once in `#home`, `.status-dot` removed, `Explore my work` uses `IconAnchorDown`, `Let's talk` and `Browse all eight projects` use `IconInternalArrow` (not `↗`), `Browse all eight projects` is not clipped at `y = 1000`, `~40%` links to `/work/medcodex/`, and `Third prize` links to `/work/qwen-image-lora/`.
  - `test("homepage links Recognition and Nobility RCM to case studies, preserves 4-quadrant skills, and aligns copy vocabulary")`: `Recognition` links to `/work/qwen-image-lora/`; `Nobility RCM` references Prism and MedCodex while preserving existing bullet wording; 4-quadrant `.skills-grid` stays intact with dek beneath heading on desktop; section H2s have no trailing period; `Resume` spelling and domain terms (`financial analytics`, `document intelligence`, `mental wellbeing`) match Task 0 locks.

- [ ] **Step 2: Run Playwright tests to verify failure**
  Run: `npx playwright test tests/e2e/portfolio.spec.ts`
  Expected: FAIL on 7-of-8 omission, missing featured tags, mobile portrait slice & `9,027px` height, duplicate `"Islamabad"`, `.status-dot`, arrow icons, and unlinked proof/recognition.

- [ ] **Step 3: Implement Homepage refinements in `src/App.tsx`, `src/work/WorkCard.tsx`, `src/data/profile.ts`, `src/index.css`, `src/work/work.css`**
  - Keep circular `.portrait-frame`, add subtle vignette/overlay so the warm beige background harmonizes with `#0b1018`.
  - In `How I work`: keep grounded verbatim substance from `profile.about[1]` formatted cleanly without the huge empty desktop left column or redundant domain list repetition.
  - Harmonize featured card thumbnail contrast in `src/work/work.css:136-214` so `Auto Apply AI` balances with neighboring cards while keeping distinct motifs.
  - Tighten mobile section padding & `.skills-grid` chip density so mobile homepage drops cleanly from `9,027px` to `≤ 6,800px`.

- [ ] **Step 4: Run full verification suite**
  Run: `npm run typecheck && npm run format:check && npm run build && npm run test:build && npm test`
  Expected: All tests PASS on desktop, mobile, and build smoke checks.

- [ ] **Step 5: Commit**
  Run: `git commit -m "feat: rebalance homepage fold, align canonical work map, link proof points, tighten copy"`

---

### Task 5: Redesign Shared Case-Study Hero Shell (`CaseStudyMeta`) & First-Screen Fold

**Files:**
- Modify: `src/work/WorkPage.tsx:71-184`
- Modify: `src/work/work.css:225-331, 406-425`
- Test: `tests/e2e/work.spec.ts`

**Interfaces:**
- Consumes: `WorkProject`, `ProvenanceBadge`, `IconAnchorDown`, `IconExternalArrow` (Tasks 1 & 3)
- Produces:
  - 2-column desktop case-study hero (`~62%` title/lede/anchors | `~38%` `CaseStudyMeta` card with Role/Context, `[data-testid="case-stack-pills"]`, and Primary Source CTA above the fold).
  - Consistent stack-pill placement inside `CaseStudyMeta` on both desktop and mobile (eliminating the desktop Col 1 vs. mobile Col 3 parent flip).
  - Visible `#evidence`, `#engineering`, `#sources` landmark headings matching jump links verbatim with `scroll-margin-top` clearing the sticky header.
  - `ProvenanceBadge` stacked directly beneath the evidence heading in reading order on both desktop and mobile.
  - `.work-hero h1 { line-height: 1.08; }` (fixing 2-line `y`/`F` crowding) and readable numeral font styling for technical model codes (`Qwen-Image-2512`).

- [ ] **Step 1: Write failing Playwright tests for desktop/mobile first-screen folds, pill parent parity, and anchor clearance across all 8 slugs**
  In `tests/e2e/work.spec.ts`:
  - `test("all eight case studies surface metadata, primary source CTA, and evidence body on first screen")`:
    - At `1440 × 1000`: `[data-testid="case-hero-meta"]` displays role/context, `[data-testid="case-stack-pills"]`, and primary source link; `[data-testid="evidence-body"]` begins at `y ≤ 920px` (`≥ 80px` of actual evidence body inside `1000px`).
    - At `390 × 844`: evidence card heading AND `ProvenanceBadge` render completely unclipped above `y = 844`.
  - `test("case study jump links match visible headings and tech pills stay in one parent across breakpoints")`: `#evidence`, `#engineering`, `#sources` clear the mobile sticky header; `[data-testid="case-stack-pills"]` stays inside `[data-testid="case-hero-meta"]` at both `1440 × 1000` and `390 × 844`; `Sources` links attach `IconExternalArrow` cleanly.

- [ ] **Step 2: Run Playwright tests to verify failure**
  Run: `npx playwright test tests/e2e/work.spec.ts`
  Expected: FAIL on missing `[data-testid="case-hero-meta"]`, `[data-testid="evidence-body"]` below `1000px`, clipped mobile heading/badge, and pill parent flip.

- [ ] **Step 3: Refactor `CaseStudy` in `src/work/WorkPage.tsx` and styles in `src/work/work.css`**
  - Keep `src/work/WorkPage.tsx` 100% static-markup compatible (zero client JS).

- [ ] **Step 4: Run full verification suite (including Task 1 mobile pagination alignment check)**
  Run: `npm run typecheck && npm run format:check && npm run build && npm run test:build && npm test`
  Expected: PASS across all 8 slugs at desktop and mobile, with zero `<script>` tags on `/work*`.

- [ ] **Step 5: Commit**
  Run: `git commit -m "feat: add case-study hero metadata block and bring evidence above desktop/mobile folds"`

---

### Task 6A: Upgrade Existing Zero-JS Evidence Widgets (Veridoc & USD Volatility Forecasting MLOps)

**Files:**
- Modify: `src/work/ProjectEvidence.tsx` (or extract `src/work/evidence/VeridocEvidence.tsx` & `UsdVolatilityEvidence.tsx`)
- Modify: `src/data/projects/veridoc.ts`, `src/data/projects/usd-volatility-forecasting.ts`
- Modify: `src/work/work.css` (Veridoc 2-line fixed radio region; USD CSS threshold track with `0.25` vertical line + x-axis ticks + text statuses)
- Test: `tests/e2e/work.spec.ts` (update `USD Volatility` H1 entry if renamed to `EUR/USD`)

**Interfaces:**
- Consumes: `ProvenanceBadge`, `CaseStudyShell`, locked `VERIDOC_SOURCE_VIEW_AND_STATUS` & `USD_VOLATILITY_FACTS` (`docs/codebase-file-map.md` §5)
- Zero-JS constraint: Both widgets remain 100% native HTML + CSS (`javaScriptEnabled: false` passes).

- [ ] **Step 1: Write failing Playwright tests pinning Veridoc `0px` mobile shift/keyboard/copy alignment and USD chart threshold/naming/scope**
  - `test("veridoc radio highlight moves cleanly with 0px mobile height delta, zero clipping, and keyboard stability")`:
    - Preserves all 3 radios (`Invoice number`, `Issue date`, `Invoice total`), moving green highlight, and page/block accessible descriptions with `javaScriptEnabled: false` AND `true`.
    - Switching all 3 radios via click and Arrow keys at `390 × 844` yields `0px` `.evidence` height delta, unclipped `.evidence-boundary` disclaimer, `document.activeElement` inside fieldset, and `Δwindow.scrollY === 0`.
    - **Task 0 gated:** Embeds verified Source View `<img>` (`width`/`height`, `naturalWidth > 0`) only if locked in Task 0; otherwise aligns `The problem` & validation copy strictly to the 3 traced fields (no unshown subtotal/confidence UI claims). Verifies first-person `What I built`, shipped vs. planned distinction from `STATUS.md`, and explicit GitHub repository label in `Sources`.
  - `test("EUR/USD volatility chart draws 0.25 threshold marker, scale, text statuses, and Prometheus/Grafana stack")`:
    - H1 and lede both use `EUR/USD`; stack pills include `Prometheus` and `Grafana`.
    - Chart draws a visible `0.25` vertical threshold marker, x-axis scale (`0.00` to `0.40`), explicit non-color text status on Weeks 1–4, and clean middot spacing (`0.31 · above threshold`) — replacing the undocumented `<meter low={0.15}>` yellow zone.
    - **Task 0 gated:** Asserts drift-metric name, `Local`/`Hosted` chip tags, hosted URL, and Grafana/MLflow `<img>` (`width`/`height`) ONLY when populated in Task 0; asserts zero placeholder images or ungrounded tags when `unavailable`.

- [ ] **Step 2: Run Playwright tests to verify failure**
  Run: `npx playwright test tests/e2e/work.spec.ts`
  Expected: FAIL on Veridoc `+23px` mobile shift/copy mismatch and USD `EUR/USD` naming/missing `0.25` line/missing `Prometheus` & `Grafana`.

- [ ] **Step 3: Implement `VeridocEvidence` and `UsdVolatilityEvidence` (zero-JS HTML/CSS) + copy/middot/orphan-heading fixes**
  - Stack `<strong>{line.value}</strong>` and `<span>{line.detail}</span>` cleanly on two fixed lines inside `.source-region` to guarantee `0px` mobile height delta.
  - Replace native `<meter>` with accessible CSS bar tracks (`role="img"` / semantic `<ul>` with text values and explicit CSS `left: 62.5%` threshold rule at `0.25`).

- [ ] **Step 4: Run full verification suite (re-verifying Task 5 fold test & Task 1 mobile pagination on Veridoc and USD Volatility)**
  Run: `npm run typecheck && npm run format:check && npm run build && npm run test:build && npm test`
  Expected: PASS across all tests including `javaScriptEnabled: false` and `EUR/USD` 2-line title fold check.

- [ ] **Step 5: Commit**
  Run: `git commit -m "feat: fix Veridoc mobile shift/copy alignment and upgrade EUR/USD drift chart"`

---

### Task 6B: Upgrade Automation & Tooling Evidence (Auto Apply AI & LinkedIn MCP)

**Files:**
- Create/Modify: `src/work/evidence/AutoApplyEvidence.tsx`, `src/work/evidence/LinkedinMcpEvidence.tsx`, `src/work/ProjectEvidence.tsx`
- Modify: `src/data/projects/auto-apply-ai.ts`, `src/data/projects/linkedin-mcp.ts`
- Modify: `src/work/work.css`
- Test: `tests/e2e/work.spec.ts` (update Auto Apply test at lines 127-133 intentionally)

**Interfaces:**
- Consumes: `ProvenanceBadge`, `CaseStudyShell`, locked `AUTO_APPLY_REPO_ENUMS` & `LINKEDIN_MCP_SCHEMA_FACTS` (`docs/codebase-file-map.md` §5)
- Zero-JS constraint: Native HTML + CSS only (e.g., structured simultaneous run-sheet record or CSS radio tabs — zero `<script>` tags).

- [ ] **Step 1: Write failing Playwright tests pinning Auto Apply run sheet & LinkedIn MCP schema/cross-link**
  - `test("auto apply renders structured run sheet with explicit safety mode, paused review checkpoint, and zero over-claims")`:
    - Displays `ProvenanceBadge(type="illustrative")` (`#1C2541`), visible `No application was submitted` safety indicator, and repo-verified live-mode-off / status values from `AUTO_APPLY_REPO_ENUMS` (zero fabricated enums).
    - Every stage (`Discover`, `Tailor`, `Review`, `Simulated result`) matches its visible content (removes `"Draft ready for inspection"` over-claim; renders `Review` visibly as a stopped checkpoint).
    - Works with `javaScriptEnabled: false`, preserves focus inside widget on keyboard navigation, and keeps `Δwindow.scrollY === 0`.
    - Rewrites `What I built` in first-person ownership and surfaces the run-mode invariant in `Scope & outcome`.
  - `test("linkedin mcp displays documented search_jobs schema, marks omitted fields, links Auto Apply AI, and uses first-person voice")`:
    - Shows documented `search_jobs` parameters and explicit omitted-field markers sourced from `LINKEDIN_MCP_SCHEMA_FACTS` (or narrows `"related LinkedIn data"` strictly to `search_jobs` if `unavailable`).
    - Links `Auto Apply AI` directly to `/work/auto-apply-ai/`.
    - Rewrites `What I built` in first person and prevents mobile orphan title (`...at a / glance`).

- [ ] **Step 2: Run Playwright tests to verify failure**
  Run: `npx playwright test tests/e2e/work.spec.ts`
  Expected: FAIL on Auto Apply generic accordion / `Tailor` over-claim and LinkedIn fixture-only voice / missing Auto Apply link.

- [ ] **Step 3: Implement zero-JS `AutoApplyEvidence` and `LinkedinMcpEvidence` + copy updates**

- [ ] **Step 4: Run full verification suite (re-verifying Task 5 fold test on Auto Apply AI & LinkedIn MCP)**
  Run: `npm run typecheck && npm run format:check && npm run build && npm run test:build && npm test`
  Expected: PASS across desktop, mobile, no-JS, and build smoke tests.

- [ ] **Step 5: Commit**
  Run: `git commit -m "feat: upgrade Auto Apply AI run sheet and LinkedIn MCP schema evidence"`

---

### Task 6C: Upgrade Media-Backed Public Case Studies (Qwen-Image LoRA & Solace AI)

**Files:**
- Create/Modify: `src/work/evidence/QwenEvidence.tsx`, `src/work/evidence/SolaceEvidence.tsx`, `src/work/ProjectEvidence.tsx`
- Modify: `src/data/projects/qwen-image-lora.ts`, `src/data/projects/solace-ai.ts`
- Modify: `src/work/work.css` (2×3 mobile `.model-inventory` grid; framed comparison & mobile-screen gallery layouts)
- Add (only if verified in Task 0): optimized local images under `public/work/` or `src/assets/work/`
- Test: `tests/e2e/work.spec.ts`

**Interfaces:**
- Consumes: `ProvenanceBadge`, `CaseStudyShell`, locked `QWEN_COMPARISON_IMAGES` & `SOLACE_SCREEN_CAPTURES` (`docs/codebase-file-map.md` §5)
- Zero-JS constraint: Pure HTML `<img>` + `<figure>` + CSS grid (`width`/`height` attributes required on every `<img>`).

- [ ] **Step 1: Write failing Playwright tests strictly gated on Task 0 verified asset paths**
  - `test("qwen-image lora surfaces third prize, 2x3 mobile stat grid, consistent LoRA/DoRA copy, and verified comparisons")`:
    - Renders `ProvenanceBadge(type="published")` (`#103229`), surfaces `Third prize` in hero metadata, reconciles `LoRA` / `DoRA` terminology, formats `Qwen-Image-2512` cleanly, and renders a **`2 × 3` stat grid on `390 × 844`** with zero bottom clipping of `"directly."`.
    - **Task 0 gated:** If `QWEN_COMPARISON_IMAGES` has verified paths, assert every `<img>` matches locked `src`, has `naturalWidth > 0`, explicit `width`/`height`, and descriptive `alt`; if `unavailable`, assert zero placeholder `<img>` elements exist.
  - `test("solace ai eliminates copy drift, clarifies AI scope, and renders verified captures or clean layer map")`:
    - Eliminates double-`"reflection"` and `"mobile project"` vs. `"mobile repository"` drift; rewrites `What I built` in first person; clarifies factual AI/Chat scope from Task 0.
    - **Task 0 gated:** If `SOLACE_SCREEN_CAPTURES` has verified React Native screenshots, assert framed `<img>` elements match locked `src`, `naturalWidth > 0`, explicit `width`/`height`, and wired-vs-sample captions; if `unavailable`, assert zero placeholder `<img>` elements and render a clean factual repository layer map without claiming unseen UI.

- [ ] **Step 2: Run Playwright tests to verify failure**
  Run: `npx playwright test tests/e2e/work.spec.ts`
  Expected: FAIL on Qwen mobile 1×6 grid/DoRA drift/hero prize/comparisons and Solace AI blank accordion/copy drift/AI scope.

- [ ] **Step 3: Implement zero-JS `QwenEvidence` and `SolaceEvidence` + copy updates**

- [ ] **Step 4: Run full verification suite (re-verifying Task 5 fold test & Task 1 mobile pagination on Qwen-Image LoRA & Solace AI)**
  Run: `npm run typecheck && npm run format:check && npm run build && npm run test:build && npm test`
  Expected: PASS with `naturalWidth > 0` on all verified assets, `0` `<script>` tags on `/work*`, and zero mobile clipping.

- [ ] **Step 5: Commit**
  Run: `git commit -m "feat: add Qwen-Image LoRA comparisons/2x3 grid and Solace AI verified evidence"`

---

### Task 7: Upgrade Private Enterprise Case Studies (Prism & MedCodex) to Structurally Distinct Simultaneous Traces

**Files:**
- Create/Modify: `src/work/evidence/PrismTrace.tsx`, `src/work/evidence/MedCodexTrace.tsx`, `src/work/ProjectEvidence.tsx`
- Modify: `src/data/projects/prism.ts`, `src/data/projects/medcodex.ts`
- Modify: `src/work/work.css`
- Test: `tests/e2e/work.spec.ts` (update no-JS Prism walkthrough at lines 148-156 to assert all 3 stages visible simultaneously!)

**Interfaces:**
- Consumes: `ProvenanceBadge`, `CaseStudyShell`, locked `PRISM_MEDCODEX_CONTEXT` & `ENTERPRISE_COPY_VOICE` (`docs/codebase-file-map.md` §5)
- Zero-JS constraint: Pure semantic HTML + CSS simultaneous traces (`javaScriptEnabled: false` shows the entire trace immediately with zero clicks required).

- [ ] **Step 1: Write failing Playwright tests pinning simultaneous visibility, structural distinction, reading-order fix, and zero-JS rendering**
  - `test("prism shows counts, deterministic formula, and grounded narrative simultaneously with no phantom controls")`:
    - With `javaScriptEnabled: false` AND `true`, on `1440 × 1000` and `390 × 844`, `"120 invoices · 6 late"`, `"6 ÷ 120 = 5%"`, and `"5% of invoices were late"` are **all simultaneously visible** inside the evidence card (no collapsing exclusive `<details>`).
    - Zero captions reference absent UI (`period`, `filters`, `reporting context`).
    - `AI Engineer · Nobility RCM` appears in hero metadata (dates/team omitted unless verified in Task 0); `ProvenanceBadge(type="synthetic")` (`#2E2414`) and private-method disclaimer stay visible.
  - `test("medcodex pins clinical quote visibly across distinct support-check and escalation panels and fixes footnote reading order")`:
    - `“Follow-up visit. Procedure details unavailable.”`, the specific missing-procedure check in `Support check`, and `"The example produces no billing code."` in `Escalation` are **all simultaneously visible** (`Support check` and `Escalation` have distinct content).
    - Card subtitle explicitly frames the **insufficient-support escalation path**.
    - `~40%` workflow-efficiency scope appears **before** (or alongside) any footnote referencing `"The reported figure"`.
    - `AI observability` chip is either substantiated per Task 0 or replaced with `Audit trails`.
    - `AI Engineer · Nobility RCM` appears in hero metadata; zero invented clinical codes or patient records.
  - `test("prism and medcodex evidence panels differ structurally, not by color tint alone")`:
    - Asserts Prism renders a 3-column connected lineage strip (`[data-trace-layout="lineage"]`) while MedCodex renders a pinned top source-note panel feeding a gate/escalation split (`[data-trace-layout="escalation-gate"]`).

- [ ] **Step 2: Run Playwright tests to verify failure**
  Run: `npx playwright test tests/e2e/work.spec.ts`
  Expected: FAIL on collapsed `<details>`, Prism phantom captions, MedCodex premature footnote, missing Nobility RCM metadata, and identical accordion markup.

- [ ] **Step 3: Implement zero-JS `PrismTrace` and `MedCodexTrace` + copy updates (honoring locked Task 0 voice rule)**

- [ ] **Step 4: Run full verification suite (re-verifying Task 5 fold test & Task 1 mobile pagination on Prism & MedCodex)**
  Run: `npm run typecheck && npm run format:check && npm run build && npm run test:build && npm test`
  Expected: PASS across desktop, mobile, no-JS, axe-core, and build smoke checks.

- [ ] **Step 5: Commit**
  Run: `git commit -m "feat: upgrade Prism and MedCodex to structurally distinct simultaneous synthetic traces"`

---

### Task 8: Post-Refactor Visual Capture Matrix, Contrast/A11y Audit & Live Runtime Verification

**Files:**
- Create/Update: Playwright visual-capture helper (capturing updated **84-PNG** post-refactor matrix at `1440 × 1000` and `390 × 844`)
- Verify: `tests/e2e/portfolio.spec.ts`, `tests/e2e/work.spec.ts`, `tests/build/site.test.mjs`, `public/sitemap.xml` (if USD route slug unchanged, verify exact match!)

**Interfaces:**
- Consumes: All changes from Tasks 1–7

- [ ] **Step 1: Run complete CI verification suite (`typecheck`, `format:check`, `build`, `test:build`, `test`)**
  Run: `npm run typecheck && npm run format:check && npm run build && npm run test:build && npm test`
  Expected: `0` errors, `0` `@axe-core/playwright` violations across all routes and states.

- [ ] **Step 2: Capture and visually inspect the updated 84-PNG production screenshot set (`1440 × 1000` desktop & `390 × 844` mobile)**
  Matrix:
  - First-screen + full-page: `/`, `/work/`, and all 8 `/work/<slug>/` routes (`40` PNGs)
  - Homepage sections: `selected-work`, `approach`, `experience`, `skills`, `contact-ready` (`10` PNGs)
  - Contact simulated states: `sending`, `success`, `error`, `timeout` (`8` PNGs)
  - Evidence views: Veridoc (`3` radio states × `2`), Auto Apply AI (`4` states × `2`), Prism (`1` × `2`), MedCodex (`1` × `2`), Solace AI (`1` × `2`), EUR/USD Volatility (`1` × `2`), Qwen-Image LoRA (`1` × `2`), LinkedIn MCP (`1` × `2`) (`26` PNGs) — **`84` PNGs total**.
  Confirm visually: zero `Skip to content` overlaps, unclipped circular mobile portrait & case folds, unified header/footer/badges/arrows, distinct Contact states, `0px` Veridoc mobile shift, unclipped Qwen footnote, and unmistakable per-project visual identity with titles covered.

- [ ] **Step 3: Run Lighthouse performance/CLS audit on `npm run preview` (`desktop` & `mobile`)**
  Expected: **`CLS ≤ 0.05`**, **`LCP ≤ 2.5s`**, and Accessibility `≥ 95` on local production build.

- [ ] **Step 4: Run manual keyboard-only & Formspree delivery/fallback check**
  Verify Tab order from top of `/` and `/work/veridoc/`, focus rings on all controls, live Formspree delivery (when `VITE_FORMSPREE_FORM_ID` is configured) or draft copy/mailto fallback.

- [ ] **Step 5: Commit verification updates**
  Run: `git commit -m "test: verify post-refactor visual matrix, WCAG 2.2 AA compliance, and CLS/LCP budgets"`
