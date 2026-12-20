# SDD ledger — plan: docs/superpowers/plans/2026-12-19-portfolio-redesign-and-fixes.md

- **Repository:** `R:\Repo\react-portfolio`
- **Branch:** `feat/portfolio-review-fixes` (isolated off `main` at `3bce043`)
- **Spec:** `docs/portfolio-critical-review.md`
- **Codebase Map:** `docs/codebase-file-map.md`
- **Phase Roadmap:** `docs/execution/phase-plan.md`

---

## Baseline Verification (Pre-Implementation)

- `npm run typecheck`: PASS (`0` errors)
- `npm run format:check`: PASS (`All matched files use Prettier code style!`)
- `npm run build`: PASS (`35` modules, built in `354ms`)
- `npm run test:build`: PASS (`1/1`)
- `npm test`: PASS (`78 passed, 18 skipped, 0 failed` in `1.0m`)

---

## Pre-Flight Conflict Scan (Before Task 1)

### Cross-Task Shared File / Interface Scan

| Task Pair | Shared File / Interface | Producer → Consumer Check | Finding & Ruling |
| --- | --- | --- | --- |
| Task 1 ↔ Task 2 | `Icons.tsx`, `src/index.css` | Task 1 exports `IconExternalArrow`, `IconInternalArrow`; Task 2 consumes them in `contact.tsx`. | Clean sequential dependency (`1 → 2`). No conflict. |
| Task 1 ↔ Task 3 | `src/App.tsx`, `src/work/WorkPage.tsx`, `SkipLink.tsx` | Task 1 introduces `SkipLink.tsx` & updates both pages; Task 3 introduces `SiteHeader`/`SiteFooter`. | Clean sequential dependency (`1 → 3`). `SkipLink` stays a standalone sibling above `SiteHeader`. |
| Task 1 ↔ Task 5 | `src/work/work.css` (`.case-navigation`) | Task 1 sets `align-items: start`; Task 5 refactors `CaseStudy` layout. | Task 5 must re-run Task 1's mobile pagination test to guard against regressions. |
| Task 2 ↔ `portfolio.spec.ts` | `contact.tsx` `readOnly` / `aria-disabled` & `"We couldn’t confirm delivery"` | Existing tests assert `toBeFocused()` on submit during sending/timeout and expect `"We couldn’t confirm delivery"`. | **Ruling:** Keep `readOnly` + `aria-disabled` (style `[readOnly]` muted via CSS instead of native `disabled`) to preserve focus retention; update line 308 assertion to `"I couldn’t confirm delivery."`. |
| Task 3 ↔ Task 4 | `src/App.tsx`, `src/data/work.ts`, `src/work/WorkCard.tsx` | Task 3 touches ONLY header/footer in `App.tsx`, splits `src/data/projects/*.ts`, owns `/work/`; Task 4 owns Home body + `WorkCard.tsx` + `profile.ts`. | Clean separation. Run sequentially (`3 → 4`). |
| Task 3 ↔ `tests/build/site.test.mjs` | Zero `<script>` invariant on `/work/*` | `site.test.mjs:80` rejects any `<script>` tag on `/work/` or `/work/<slug>/`. | **Ruling:** `SiteHeader`, `SiteFooter`, `ProvenanceBadge`, `CaseStudyMeta`, and all evidence modules in Tasks 5, 6A, 6B, 6C, 7 MUST remain 100% zero-JS HTML + CSS. |
| Task 4 ↔ `portfolio.spec.ts` | H2 periods (`lines 41,79,355`) & `.hero-focus` (`line 335`) | Plan locks no trailing periods on section H2s and removes duplicate city from `.hero-focus`. | **Ruling:** Update those 4 exact test strings in Task 4 intentionally alongside the copy changes. |
| Task 5 ↔ Tasks 6A/6B/6C/7 | `CaseStudy` fold (`≥ 80px` evidence body in `1000px`, unclipped mobile title+badge in `844px`) | Later evidence refactors replace `[data-testid="evidence-body"]`. | Re-run Task 5 fold test & Task 1 pagination test at the end of Tasks 6A, 6B, 6C, and 7. |
| Task 6A ↔ `work.spec.ts` & `sitemap.xml` | USD Volatility display title vs. URL slug | Plan updates display title to `EUR/USD Volatility Forecasting MLOps`. | **Ruling:** Keep slug `/work/usd-volatility-forecasting/` unchanged so `sitemap.xml`, `site.test.mjs`, and external links do not break; update H1/title string in `work.spec.ts:10`. |
| Task 6B/7 ↔ `work.spec.ts` | Auto Apply `<details>` (`line 128`) & no-JS Prism clicks (`line 151`) | Plan replaces exclusive `<details>` accordions with structured run sheet (Auto Apply) and simultaneous trace (Prism). | **Ruling:** Update `work.spec.ts` assertions in Tasks 6B and 7 to verify zero-JS simultaneous/structured evidence rendering. |

### Single-Task Self-Consistency Scan

| Task | Internal Consistency Check | Status / Ruling |
| --- | --- | --- |
| Task 0 | Branch isolation, baseline CI, Task 0 lock table (`docs/codebase-file-map.md` §5). | Clean. Rulings recorded below. |
| Task 1 | Tests, `SkipLink.tsx`, `Icons.tsx`, CSS updates align. | Clean. Note: `portfolio.spec.ts:136` presses `Tab` which activates `:focus-visible` in Chromium, so switching `.skip-link:focus` → `.skip-link:focus-visible` preserves keyboard tests while stopping programmatic/scroll occlusion. |
| Task 2 | All 6 Contact states (`idle`/`sending`/`draft`/`success`/`error`/`unconfirmed`) covered; special-char `mailto:` helper tested cleanly. | Clean. |
| Task 3 | `SiteHeader`/`SiteFooter`/`ProvenanceBadge`/per-slug `src/data/projects/*.ts` + `/work/` mobile fold aligned. | Clean. |
| Task 4 | Homepage parity (`all-8` default), circular portrait unclipped, mobile height `≤ 6,800px`, cross-links, copy locks aligned. | Clean. |
| Task 5 | 2-column desktop hero (`CaseStudyMeta`), single pill parent, `#evidence` visible heading, mobile & desktop fold tests aligned. | Clean. |
| Task 6A | Veridoc (`0px` mobile shift, copy aligned to 3 fields, GitHub link) & EUR/USD Volatility (`0.25` line, scale, Week 1–4 text status, `Prometheus`/`Grafana`) are zero-JS & zero-fabrication. | Clean. |
| Task 6B | Auto Apply AI structured run sheet (résumé/work-verified labels only) & LinkedIn MCP (`search_jobs` fixture + Auto Apply link) are zero-JS & zero-fabrication. | Clean. |
| Task 6C | Qwen-Image LoRA (`Third prize` in hero, `2×3` mobile grid, `LoRA`/`DoRA` reconciled, zero placeholder images) & Solace AI (zero-JS layer/surface map, zero fake phone UI, copy cleaned) are zero-JS & zero-fabrication. | Clean. |
| Task 7 | Prism (`lineage`) & MedCodex (`escalation-gate`) structurally distinct zero-JS simultaneous traces, reading-order fix, `Nobility RCM` hero context, `AI observability` substantiated via résumé. | Clean. |
| Task 8 | Full CI gate, post-refactor desktop/mobile screenshot capture & visual review, WCAG 2.2 AA axe-core, keyboard/no-JS checks, whole-branch final review + Grok audit. | Clean. |

---

## Task 0 Rulings

- **Ruling 0.1 (Branch Isolation):** Created `feat/portfolio-review-fixes` from `main` (`3bce043`) carrying the current WIP portfolio changes cleanly and committing a baseline snapshot on `feat/portfolio-review-fixes` — leaves `main` untouched while giving every task a clean `BASE..HEAD` diff. Cost if wrong: trivially reversible via `git reset` or deleting the feature branch.
- **Ruling 0.2 (Unavailable External Assets):** External images not present inside `R:\Repo\react-portfolio` (Qwen Hugging Face showcase PNGs, Solace React Native screenshots, Veridoc Source View capture, USD Grafana screenshot) are locked as `unavailable` in Task 0 rather than fabricated or fetched blindly — Tasks 6A/6C render honest zero-placeholder upgrades with prominent link-outs and explicit tests banning placeholder `<img>` tags. Cost if wrong: dropping real PNG files into `public/work/` later is a trivial additive follow-up.
- **Ruling 0.3 (Résumé-Grounded Facts):** Kept `rayyanahmed265@yahoo.com`, `Harness Engineering`, `Deep Agents`, exact `OZIBOOK` / `Digital Empowerment Networks` titles, `CAPTCHA/2FA handoff` (Auto Apply AI), and `AI observability` + `audit trail compliance` + manual-drafting-to-review shift (MedCodex) because all are directly verified in `public/Rayyan_Ahmed_AI_Engineer_Resume.pdf`. Cost if wrong: trivial single-string edit if user updates résumé.
- **Ruling 0.4 (Editorial Defaults Locked):** Applied plan defaults (`all-8` on Home matching `workGroups`, unaccented `Resume`, no trailing periods on section H2s, unified footer `rayyan.ai | © 2026 Rayyan Ahmed | GitHub · LinkedIn · Contact`, hybrid first-person enterprise voice, `EUR/USD` display title keeping `/work/usd-volatility-forecasting/` slug). Cost if wrong: all centralized in `profile.ts`, `SiteFooter.tsx`, and `projects/*.ts`.

---

## Task Execution Log

- **Task 1:** complete (commits `8dbff66..ee29de3`, review clean — `SkipLink.tsx`, `Icons.tsx`, `.skip-link:focus-visible`, `.text-link` `6px` gap, `.case-navigation` `align-items: start`; TDD RED 2/2 -> GREEN 2/2; `typecheck`/`format:check`/`build`/`test:build` PASS).
  - *Tracked finding (pre-existing, outside Task 1 scope):* Late Google Fonts `woff2` swap shifts `#professional-experience` past `lineFor()` (`162px`) in `src/App.tsx:45-83`, causing intermittent `aria-current="location"` flicker in `portfolio.spec.ts:348` under 8-worker load. **Route to Task 4** (Homepage `App.tsx` owner) to make scroll-spy resilient to font-swap layout shifts.
  - *Task 1 minor (deferred):* `.skip-link:focus-visible` outline offset `(0,0)` + `white-space: normal` (addressed in `04c023d`), `IconBaseProps` in `Icons.tsx`, tighter skip-link width/clip-path assertions.
- **Task 2:** complete (commits `ee29de3..563ef12`, fix round 1/5 `563ef12..04c023d` — 2 addressed, 0 open; review clean).
  - *Grok Phase 1 Bug-Finding Round (`grok-4.7` on `8dbff66..563ef12`):* 0 Critical, 1 Important (`updateText`/email `onChange` resetting `error`/`unconfirmed` to `idle` on any keystroke), 2 Minor. Fixed in `04c023d` and confirmed ADDRESSED by scoped re-reviewer.
  - *Task 2 minor (deferred):* `.field-label` label click-target width; long-draft timeout (`!draftFits`) button order (per spec); `IconBaseProps` in `Icons.tsx`.
- **Phase 1:** complete — documented in `docs/execution/phase-1-report.md`.
- **Task 3:** complete (commits `e40608b..34b7660`, spec ✅, zero Critical; 1 Important touch-target note on mobile `.work-jumps a` `min-height: 36px` vs `44px` resolved in Phase 2 Fix Round 1 `21fd67f`).
  - *Task 3 minor (deferred):* `NavSection` narrow prop type in `SiteHeader.tsx`, `profile.github` reuse in `src/data/projects/*.ts`.
- **Task 4:** complete (commits `34b7660..d58230f`, fix round 1 `d58230f..21fd67f`, fix round 2 `21fd67f..3edacc6` — all Critical/Important addressed, 0 open; review clean; `npm test` 113 passed, 31 skipped, 0 failed across 8 workers + 9/9 mobile scroll-spy repeats).
  - *Grok Phase 2 Bug-Finding Round (`grok-4.7` on `e40608b..d58230f`):* 0 Critical, 1 Important (mobile `.work-jumps a` `36px` vs `44px` touch target — fixed in `21fd67f` while keeping `/work/` Solace AI `bottom=713px <= 844px`), 3 Minor (`onFontsReady` scroll guard fixed in `21fd67f`; mobile `.skills-grid .tags li` `0.67rem` & `.role-links` inline height deferred for final triage).
  - *Phase 2 Fix Round 1 Re-Review (`21fd67f`):* Caught Important regression where homepage `WorkCard` `<h4>` titles dropped `Instrument Serif` styling (`src/index.css` only styled `h1, h2, h3`). Fixed in `3edacc6` (`font-family: var(--serif); font-weight: 400; line-height: 1.08; letter-spacing: -0.01em;` on `.work-card-copy :is(h3, h4)` + computed-style TDD test) and verified ADDRESSED by Fix Round 2 Re-Reviewer.
- **Phase 2:** complete — documented in `docs/execution/phase-2-report.md`.
- **Task 5:** complete (commits `3e20cb0..3b36b32`, fix round 1 `3b36b32..2622a38` — 3 addressed, 0 open; review clean; `npm test` 117 passed, 33 skipped, 0 failed; desktop `evidence-body` `top <= 835 <= 920`, mobile `.provenance-badge` `bottom <= 719 <= 844`, 44px mobile breadcrumbs).
  - *Task 5 minor (deferred):* `var(--sans, ...)` fallback in `src/work/work.css` (`--sans` not in `:root`); external link screen-reader new-tab announcement convention (shared with `SiteFooter`).
- **Task 6A:** complete (commits `2622a38..464b54e`, `Verdict: APPROVED`, 0 Critical; `npm test` 121 passed, 35 skipped, 0 failed; Veridoc `0.00px` mobile height delta across all 3 radios; EUR/USD threshold at `0.625` with 0 tick overlaps down to `320px`).
  - *Task 6A queued for Phase 3 fix pass:* Assert mobile `.drift-track-threshold` visibility & `~0.625` alignment at `390×844` in `tests/e2e/work.spec.ts:1011-1019`; raise `.drift-track` border & `.drift-scale` top rule contrast from `#354558` toward `--control-border` (`#657486`); add `aria-labelledby` to `<figure className="drift-figure">`; prune shadowed `.source-region` rule.
- **Task 6B:** complete (commits `464b54e..fe5943b`, fix round 1 `fe5943b..9623307` — 2 addressed, 0 open; review clean; `npm test` 125 passed, 37 skipped, 0 failed; Auto Apply desktop `786px <= 920`, mobile badge `696px <= 844`; LinkedIn MCP desktop `759px <= 920`, mobile badge `701px <= 844`).
  - *Task 6B minor (deferred):* `.run-sheet-state` mobile `0.64rem` font size; hardcoded RGB assertions in `tests/e2e/work.spec.ts:1068-1069`.
- **Task 6C:** complete (commits `9623307..f050c58`, `Verdict: APPROVED`, 0 Critical, 0 Important; `npm test` 129 passed, 39 skipped, 0 failed; Qwen 390×844 `#evidence` `533.3px` exact `2×3` grid, 44px links, 0 `<img>`; Solace 390×844 `#evidence` `804px`, 2 layers, 0 `<details>`, 0 `<img>`).
  - *Grok Phase 3 Bug-Finding Round (`grok-4.7` on `3e20cb0..f050c58`):* 0 Critical, 3 Important (Veridoc `820×900` tablet rail height jump `+18.09px`; EUR/USD mobile threshold marker test lock + `#354558` low-contrast track/axis borders; no-JS Qwen & LinkedIn MCP layout checks missing `document.fonts.ready` + Qwen vertical row progression).
  - *Phase 3 Fix Round 1 (`f050c58..04c8d26`):* All 3 Grok Important findings + Task 6A/6C polishes (`--sans` in `:root`, clean Solace `.arch-connector` `—`, pruned shadowed `.source-region`) fixed via TDD (`RED 4/10 -> GREEN 10/10`; `npm test` 129 passed, 39 skipped, 0 failed) and verified ADDRESSED by scoped re-reviewer (`Ready to close Phase 3: YES`).
  - *Phase 3 minors (deferred for final triage):* `drift-figure` `aria-labelledby` & SR `0.00–0.40` bound; `VeridocEvidence` redundant `aria-labelledby="invoice-caption"`; `AutoApply` `.run-sheet-state` `0.64rem` & RGB assertions; `role="list"` on `list-style: none` lists; external link SR new-tab suffix convention; `LoRA` hero vs `DoRA` engineering placement.
- **Phase 3:** complete — documented in `docs/execution/phase-3-report.md`.
- **Task 7:** complete (commits `af74778..ff0695a`, `Verdict: APPROVED`, 0 Critical, 0 Important; `npm test` 133 passed, 41 skipped, 0 failed; dead `sequence` union/CSS removed; zero `"résumé"` wording left in `src/`; Prism `[data-trace-layout="lineage"]` 3-col strip & MedCodex `[data-trace-layout="escalation-gate"]` pinned-note split visually verified).
  - *Task 7 minor (triaged in Final Polish Wave `6844b3e`):* `role="list"` on `PrismTrace` `<ol>`, `.medcodex-panel-value` `letter-spacing: 0`, border lightness nudges, test title `"visibly beside"` -> `"visibly above"` — all fixed in `6844b3e`; nested `<section>` inside `#evidence` parked cleanly.
- **Task 8 & Final Whole-Branch Review:** complete (commit `6844b3e`, scoped re-review `Ready to finalize & hand off: YES`).
  - *Whole-Branch Final Reviewer (`8dbff66..ff0695a`):* 0 Critical, 2 Important (`Earlier repositories` `target="_blank" rel="noopener noreferrer"`, long-draft timeout `!draftFits` `Copy draft` primary CTA) + triaged minor polish bundle — all fixed in `6844b3e`.
  - *Grok CLI (`grok-4.7`) Final Whole-Branch Audit:* 0 Critical, 2 Important (Prism `"visible on screen"` mobile wording -> `"stay directly inspectable in this trace"`, Veridoc `STATUS.md` validation/confidence scoping) — both fixed in `6844b3e`.
  - *Post-Refactor Visual & CLS Audit (`vite preview`, 10 routes × 2 viewports):* `0` horizontal overflow across all 20 checks; `CLS = 0` and `0` `<script>` tags on all 9 `/work*` static routes; Home CLS `0.0343` desktop / `0.0427` mobile (`≤ 0.05`), mobile height `6,296px` (`≤ 6,800px`); Solace mobile wrapped middot caught visually and fixed in `6844b3e`.
  - *Deep Pre-Deployment Validation Battery (`50` viewport×route checks `320px–1440px`, `20` WCAG 2.0/2.1/2.2 A+AA axe scans, `53` internal links, `14` GitHub/HF external links, `9` no-JS routes, `0` prod `npm audit` vulnerabilities):* Caught real pre-existing WCAG 2.1 Level A (`label-content-name-mismatch`, SC 2.5.3) on `rayyan.ai` wordmarks (`SiteHeader.tsx`, `SiteFooter.tsx`) and `Previous case` pagination (`WorkPage.tsx`); fixed via TDD (`RED 2/3 -> GREEN`) and added `"wcag21a"` permanently to CI axe scans -> `deep-verify` passed `100%` (`0` failures across all checks).
  - *Parked Minors (Ruling 8.1 — intentionally parked after dual whole-branch & Grok triage):* External-link screen-reader `(opens in a new tab)` suffix (AAA convention, affects existing exact-name tests); `profile.github` URL repetition in standalone `src/data/projects/*.ts`; mobile `.skills-grid .tags li` (`0.67rem`) & `.run-sheet-state` (`0.64rem`) sizing for vertical fold budgets; nested `<section>` landmarks inside `#evidence` (zero axe-core violations); `LoRA` hero title vs `DoRA` Engineering reconciliation; Auto Apply 4-pill hero scannability cap; exact-token RGB test locks in `tests/e2e/work.spec.ts`. Cost if wrong: all are isolated, non-breaking additive tweaks.
- **Phase 4:** complete — documented in `docs/execution/phase-4-report.md`. All 5 phases (Phases 0–4, Tasks 0–8) complete on `feat/portfolio-review-fixes` (`main` untouched at `3bce043`).
