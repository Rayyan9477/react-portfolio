# Phased Execution Roadmap (`feat/portfolio-review-fixes`)

> **Master Plan:** [`../superpowers/plans/2026-12-19-portfolio-redesign-and-fixes.md`](../superpowers/plans/2026-12-19-portfolio-redesign-and-fixes.md)  
> **Review Spec:** [`../portfolio-critical-review.md`](../portfolio-critical-review.md)  
> **Codebase Map & Locked Decisions:** [`../codebase-file-map.md`](../codebase-file-map.md)  
> **Live Ledger:** [`./execution-ledger.md`](./execution-ledger.md)

---

## Execution Methodology

- **Subagent-Driven Development:** Every task is executed by a fresh `implementer` subagent (strict TDD: RED → GREEN → REFACTOR, single scoped brief, zero nested subagents), followed by an independent read-only `task-reviewer` subagent auditing the exact `BASE..HEAD` diff for Spec Compliance + Code Quality.
- **End-of-Phase Grok CLI Bug-Finding & Second-Opinion Rounds:** At the end of every implementation phase (Phases 1–4), `grok` (`grok-4.7`) reviews the phase diff in read-only mode to hunt for regressions, edge-case bugs, accessibility gaps, and evidence-grounding leaks. Any Critical/Important findings go through a TDD fix + re-review round before advancing.
- **Zero-JS & CI Verification Gates:** Every phase must pass `npm run typecheck`, `npm run format:check`, `npm run build`, `npm run test:build` (enforcing zero `<script>` tags on `/work*`), and `npm test` (Playwright desktop/mobile/email-configured + `@axe-core/playwright`).
- **Handoff Documentation:** Every phase writes its permanent report in `docs/execution/phase-<N>-report.md` and appends commits, test counts, Grok findings, and rulings to `docs/execution/execution-ledger.md` so any future agent has full context.

---

## Phase Breakdown

### Phase 0 — Branch Isolation, Baseline Verification & Task 0 Lock
- **Scope:** Create feature branch `feat/portfolio-review-fixes` (leaving `main` untouched), snapshot pre-review portfolio + docs, verify baseline CI (`78 passed`), lock Task 0 decisions & résumé-verified repo facts (`docs/codebase-file-map.md` §5), run SDD pre-flight conflict scan.
- **Deliverables:** `docs/codebase-file-map.md` (locked), `docs/execution/phase-plan.md`, `docs/execution/execution-ledger.md`.

### Phase 1 — Accessibility Foundations, Semantic Icons & Contact State Machine (`Tasks 1 & 2`)
- **Task 1:** Shared `SkipLink.tsx` (strict `:focus-visible` clip/pin eliminating mobile overlap), `Icons.tsx` (`IconDownload`, `IconInternalArrow`, `IconExternalArrow`, `IconAnchorDown`), attached `.text-link` arrows, top-aligned mobile `.case-navigation`.
- **Task 2:** Rebuild Contact 6-state UI (`idle`/`sending`/`draft`/`success`/`error`/`unconfirmed`) preserving `readOnly` + `aria-disabled` focus retention: required indicators, non-`↗` submit, muted `readOnly` styling, framed callouts + icons, first-person `"I couldn’t confirm delivery."`, Timeout leading with `Open email draft` primary CTA, neutral Formspree helper phrasing, `GitHub` link beside `LinkedIn`, mobile spacing, special-character `mailto:` TDD test.
- **Phase 1 Exit Gate:** Per-task `task-reviewer` + **Grok CLI Phase 1 Bug-Finding Round** + TDD fixes + `docs/execution/phase-1-report.md`.

### Phase 2 — Global Chrome, Canonical Per-Slug Data, Epistemic Badges & Homepage Rebalance (`Tasks 3 & 4`)
- **Task 3:** Shared zero-JS-compatible `SiteHeader.tsx` (`Work · Experience · Skills · Contact` + `Resume` download, active `Work` on `/work/` and `/work/<slug>/`), unified `SiteFooter.tsx` (`rayyan.ai | © 2026 Rayyan Ahmed | GitHub · LinkedIn · Contact`), `ProvenanceBadge.tsx` (`published` `#103229`, `synthetic` `#2E2414`, `illustrative` `#1C2541`), split `src/data/projects/<slug>.ts`, `/work/` mobile jump-strip & Solace card engineering decision.
- **Task 4:** Rebalance Homepage (`src/App.tsx`, `src/work/WorkCard.tsx`, `src/data/profile.ts`, `src/index.css`, `src/work/work.css`): deduplicate `"Islamabad"`, remove `.status-dot`, circular portrait dark-grading + unclipped mobile fold, canonical all-8 Selected Work parity + stack pills on featured cards + harmonized thumbnail contrast, tighten `How I work` & mobile height (`≤ 6,800px`), cross-link Hero proof / Recognition / Nobility RCM → case studies, unify `Resume` spelling, H2 punctuation, and domain vocabulary.
- **Phase 2 Exit Gate:** Per-task `task-reviewer` + **Grok CLI Phase 2 Bug-Finding Round** + TDD fixes + `docs/execution/phase-2-report.md`.

### Phase 3 — Case-Study Hero Shell & Six Public/Published Evidence Upgrades (`Tasks 5, 6A, 6B, 6C`)
- **Task 5:** Shared zero-JS 2-column desktop `CaseStudyMeta` hero (`Role/Context`, `[data-testid="case-stack-pills"]`, Primary Source CTA above fold), single pill parent across breakpoints, visible `#evidence` landmark + `scroll-margin-top`, `ProvenanceBadge` under evidence title, 2-line H1 `line-height: 1.08`, desktop (`≥ 80px` evidence body in `1000px`) & mobile (unclipped title + badge in `844px`) folds.
- **Task 6A:** Veridoc (`0px` mobile height delta, 2-line `.source-region`, zero disclaimer clip, problem/outcome aligned to 3 traced fields, explicit GitHub repo link) + EUR/USD Volatility Forecasting MLOps (display title `EUR/USD Volatility Forecasting MLOps`, zero-JS CSS drift track with drawn `0.25` threshold line + `0.00–0.40` scale + Week 1–4 text statuses replacing `<meter low={0.15}>`, `Prometheus` & `Grafana` added to stack).
- **Task 6B:** Auto Apply AI (zero-JS structured run-sheet view replacing pastel accordion, prominent `"No application was submitted"` + `live mode: off` + `CAPTCHA/2FA handoff` pause checkpoint, remove `"Draft ready for inspection"` over-claim, first-person voice) + LinkedIn MCP (documented `search_jobs` fixture with explicit simplified-response annotation, direct link to `/work/auto-apply-ai/`, narrowed scope copy, first-person voice, fix mobile orphan heading).
- **Task 6C:** Qwen-Image LoRA (`Third prize` in hero, `2 × 3` mobile stat grid fixing `"directly."` clip, reconciled `LoRA`/`DoRA` explanation, tabular/readable `Qwen-Image-2512`, prominent Hugging Face gallery & leaderboard links with zero placeholder images) + Solace AI (zero-JS repository layer & surface map grounded in `Solace-AI` / `Solace-AI-Mobile`, zero placeholder phone UI, fix double-"reflection" & `"project"`/`"repository"` drift, honest AI/Chat scope, first-person voice).
- **Phase 3 Exit Gate:** Per-task `task-reviewer` + **Grok CLI Phase 3 Bug-Finding Round** + TDD fixes + `docs/execution/phase-3-report.md`.

### Phase 4 — Private Enterprise Traces, Visual Capture Matrix & Final Whole-Branch Review (`Tasks 7 & 8`)
- **Task 7:** Upgrade Prism & MedCodex into structurally distinct zero-JS simultaneous synthetic traces (`PrismTrace` `[data-trace-layout="lineage"]` 3-column connected calculation lineage vs. `MedCodexTrace` `[data-trace-layout="escalation-gate"]` pinned clinical note + distinct Support Check & Escalation Outcome split), remove Prism phantom captions, fix MedCodex premature footnote ordering, substantiate `AI observability` with résumé-verified `audit trail compliance`, add `AI Engineer · Nobility RCM` hero context, apply hybrid first-person voice.
- **Task 8:** Full CI verification + Playwright post-refactor desktop (`1440×1000`) & mobile (`390×844`) screenshot verification & visual inspection + keyboard/no-JS/WCAG 2.2 AA audit + **Whole-Branch Final Review (Most-capable `task-reviewer` + Grok CLI `grok-4.7` Final Whole-Branch Bug Hunt)** + `docs/execution/phase-4-report.md` & final ledger closure.
