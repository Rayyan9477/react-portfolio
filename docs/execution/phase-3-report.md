# Phase 3 Execution Report — Case-Study Hero Shell & Six Public Evidence Upgrades

> **Phase Scope:** Task 5 (`CaseStudyMeta` 2-column hero shell, reading-order evidence header, desktop/mobile folds) + Task 6A (Veridoc zero-shift radio widget & EUR/USD Volatility drift chart) + Task 6B (Auto Apply AI zero-JS run sheet & LinkedIn MCP contract boundary) + Task 6C (Qwen-Image LoRA mobile `2×3` grid/links & Solace AI two-repository architecture map) + Grok CLI (`grok-4.7`) Phase 3 Bug-Finding Round & Fix Round 1.  
> **Branch:** `feat/portfolio-review-fixes`  
> **Commits:** `3b36b32`, `2622a38`, `464b54e`, `fe5943b`, `9623307`, `f050c58`, `04c8d26` (base `3e20cb0`)

---

## 1. Delivered Changes

### Task 5 (`3e20cb0..3b36b32..2622a38`)
- Redesigned `.work-case .work-hero` (`src/work/WorkPage.tsx`, `src/work/work.css`) into a 2-column desktop grid (`minmax(0, 1.55fr) minmax(280px, 1fr)`) with `<aside className="case-hero-meta" data-testid="case-hero-meta">` holding `Context`, single `<ul className="tags" data-testid="case-stack-pills">` (removing the duplicate bottom pills under `#engineering`), and above-the-fold primary CTA (`CaseSourceLink`).
- Hardened `CaseSourceLink` (`2622a38`) to guard empty `sources` and explicitly distinguish external URLs (`/^https?:\/\//i` -> `target="_blank" rel="noopener noreferrer"` + `<IconExternalArrow />`), PDF downloads (`/\.pdf(?:$|[?#])/i` -> `download` + `<IconDownload />`), and internal routes (`<IconInternalArrow />`).
- Stacked `.evidence-kicker` (`Evidence`), `#evidence-heading`, and `<ProvenanceBadge>` cleanly in reading order on desktop and mobile (`src/work/ProjectEvidence.tsx`), wrapped widget content in `[data-testid="evidence-body"]`, aligned `"Reported outcome"` / `"Resume summary (PDF)"` spelling, and restored `44px` mobile breadcrumb touch targets while holding desktop `evidence-body` `top <= 835px <= 920px` and mobile `.provenance-badge` `bottom <= 719px <= 844px` across all 8 case studies.

### Task 6A (`2622a38..464b54e`)
- Created zero-JS `src/work/evidence/VeridocEvidence.tsx` and `src/work/evidence/UsdVolatilityEvidence.tsx` (`src/work/ProjectEvidence.tsx` delegates `document` and `forecast`).
- **Veridoc (`src/data/projects/veridoc.ts`, `VeridocEvidence.tsx`, `work.css`):** Stacked `.source-region` into two crisp block lines (`strong` + `span`), aligned `context`/`result` strictly to the 3 traced fields (removing the unshown subtotal/tax contradiction), rewrote `implementation` in first-person voice, added primary `"GitHub repository"` link first, updated `proof` to `"Trace each field to its page region"`, and eliminated mobile layout shift (`0.00px` `.evidence` height delta across all 3 radios with `javaScriptEnabled: false` and `true`).
- **EUR/USD Volatility (`src/data/projects/usd-volatility-forecasting.ts`, `UsdVolatilityEvidence.tsx`, `work.css`):** Kept `/work/usd-volatility-forecasting/` slug unchanged while updating display name to `"EUR/USD Volatility Forecasting MLOps"`, added `Prometheus` & `Grafana` to `stack`, replaced `<meter>` with a zero-JS CSS bar-track chart featuring a drawn `0.25` threshold marker (`62.5%`, `[data-testid="drift-threshold-line"]`), x-axis scale (`0.00`..`0.40`, zero tick overlap down to `320px`), and non-color text statuses on all 4 weeks (`baseline`, `watch zone`, `above threshold`).

### Task 6B (`464b54e..fe5943b..9623307`)
- Created zero-JS `src/work/evidence/AutoApplyEvidence.tsx` (`kind: "run-sheet"`, `[data-evidence-layout="run-sheet"]`) and `src/work/evidence/LinkedinMcpEvidence.tsx` (`[data-evidence-layout="mcp-contract"]`).
- **Auto Apply AI (`src/data/projects/auto-apply-ai.ts`):** Replaced the generic `<details>` accordion with a simultaneous structured simulated run sheet: high-contrast safety bar (`Run mode: simulated (live mode off)` / `Submission status: No application was submitted`), 4 state-tagged steps (`01 · Discover`, `02 · Tailor` eliminating `"Draft ready for inspection"`, `03 · Review checkpoint` amber paused gate citing `CAPTCHA/2FA handoff`, `04 · Simulated result`), first-person `implementation`, and run-mode invariant in `result`.
- **LinkedIn MCP (`src/data/projects/linkedin-mcp.ts`):** Upgraded the `search_jobs` fixture into crisp side-by-side panels plus a **Workflow boundary** strip linking directly to `/work/auto-apply-ai/` (`See Auto Apply AI` with `<IconInternalArrow />`), narrowed `description` removing `"and related LinkedIn data"`, and removed fixture meta-narration.
- **Task 6B Fix Round 1 (`9623307`):** Added explicit DOM whitespace and `.sr-only` separators inside `AutoApplyEvidence.tsx` (`—`) and `LinkedinMcpEvidence.tsx` (`separate from`), aligned `"resume"` spelling, and locked `>= 44px` tap target height on `See Auto Apply AI`.

### Task 6C (`9623307..f050c58`)
- Created zero-JS `src/work/evidence/QwenEvidence.tsx` (`[data-evidence-layout="model-card"]`) and `src/work/evidence/SolaceEvidence.tsx` (`kind: "architecture-map"`, `[data-evidence-layout="architecture-map"]`).
- **Qwen-Image LoRA (`src/data/projects/qwen-image-lora.ts`):** Switched mobile `.model-inventory` (`<= 640px`) to a true `2 × 3` grid (`#evidence` height `533.3px`, zero clipping of `"directly."`), rendered `.model-inventory dd` in tabular sans numerals, embedded published-outputs link-outs directly inside `#evidence` (HF Base vs. Fine-Tune comparisons + archived 3rd-prize leaderboard, `>= 44px` tap targets, `0` placeholder `<img>`), and reconciled `DoRA` as a `LoRA variant` in first-person `implementation`.
- **Solace AI (`src/data/projects/solace-ai.ts`):** Replaced the 3-row `<details>` accordion with a zero-JS 2-layer architecture map (`Solace-AI-Mobile` navigation/surfaces + integration honesty note; `Solace-AI` platform boundaries + explicit AI/Chat & clinical scope note), updated `proof` to `"Two-repository wellbeing architecture"`, eliminated `"mobile project"` drift, and enforced `0` placeholder `<img>` tags.

### Phase 3 Fix Round 1 (`f050c58..04c8d26`) — Driven by Grok CLI (`grok-4.7`) + Task 6A/6C Reviewers
- **Grok Important #1 Fixed (Veridoc tablet `820 × 900` height jump):** Verified genuine RED failure (`459.08 -> 477.17`, `+18.09px`) where `.document-proof` stayed 2-column down to `640px`. Collapsed `.document-proof` to 1-column at `@media (max-width: 850px)` and pruned shadowed `.source-region` CSS — full `320..1440px` sweep now holds `0.00px` delta and 1-line coordinates at `390×844`, `820×900`, and `1440×1000`.
- **Grok Important #2 + Task 6A Reviewer Fixed (EUR/USD mobile threshold & contrast):** Raised `.drift-track` border and `.drift-scale` top rule from `#354558` (~1.9:1) to `var(--control-border)` (`#657486`, ~3.74:1) and locked Playwright assertions at `390×844` confirming all 4 `.drift-track-threshold` dashed markers are visible and aligned at `~0.625` (`±0.025`).
- **Grok Important #3 Fixed (Font-ready no-JS layout assertions & true 2×3 progression):** Awaited `document.fonts.ready` before geometry checks in Qwen and LinkedIn MCP tests and asserted both vertical row progression (`boxes[2].y > boxes[0].y`, `boxes[4].y > boxes[2].y`) and horizontal order across all 3 rows on Qwen.
- **Polishes Fixed:** Defined `--sans: "Instrument Sans", system-ui, sans-serif;` in `:root` (`src/index.css`) and simplified `.arch-connector` in `SolaceEvidence.tsx` to a single clean em dash (`—`).
- *Note on Grok minor (`prefers-reduced-motion` scroll-behavior):* Confirmed `src/index.css:995-998` already sets `html { scroll-behavior: auto; }` under `prefers-reduced-motion: reduce` (outside the Phase 3 diff window).

---

## 2. Verification & Review Summary

- **TDD Evidence:** RED → GREEN verified on Task 5 (`2/2`), Task 5 Fix 1 (`2/2`), Task 6A (`6/6`), Task 6B (`4/4`), Task 6B Fix 1 (`4/4`), Task 6C (`4/4`), and Phase 3 Fix Round 1 (`4/10` -> `10/10`, confirming Veridoc `820×900` `+18.09px` jump before fix -> `0.00px` after fix).
- **CI Gates:** `npm run typecheck`, `npm run format:check`, `npm run build`, `npm run test:build` (`1/1`, `9` `/work*` static HTML pages with `0` `<script>` hits), and `npm test` (**129 passed, 39 skipped, 0 failed** across `desktop`, `mobile`, `email-configured`; WCAG 2.2 AA axe-core, Task 5 folds, Task 1 pagination, and `320px` reflow all green).
- **Independent Reviews:** Task 5 Reviewer + Fix Re-Reviewer, Task 6A Reviewer (`APPROVED`), Task 6B Reviewer + Fix Re-Reviewer, Task 6C Reviewer (`APPROVED`, 0 Critical/Important), Grok CLI (`grok-4.7`) Phase 3 Audit (0 Critical, 3 Important — all fixed in `04c8d26`), and Phase 3 Fix Re-Reviewer (`Ready to close Phase 3: YES`).

### Deferred Minors (For Final Whole-Branch Triage)
- `UsdVolatilityEvidence.tsx`: `<figure className="drift-figure">` has no `aria-labelledby` pointing to `<figcaption>`, and `.drift-scale-row` (`0.00–0.40`) is `aria-hidden="true"`.
- `VeridocEvidence.tsx:26-27`: `aria-labelledby="invoice-caption"` points at its own `<figcaption>` (redundant naming).
- `AutoApplyEvidence.tsx` / `work.css`: `.run-sheet-state` uses `0.64rem` at `<= 640px`; `tests/e2e/work.spec.ts:1068-1069` asserts literal RGB strings; `auto-apply-ai.ts` stack pills omit `Bedrock`/`FAISS`/`WebSocket` named in prose.
- `SolaceEvidence.tsx` / `QwenEvidence.tsx`: missing `role="list"` on `list-style: none` lists (consistent with repo `.tags`); external `target="_blank"` links lack `(opens in a new tab)` SR suffix (consistent with `SiteFooter`); LoRA/DoRA reconciliation lives in Engineering below the fold while hero stays `LoRA`.
- `prism.ts` & `medcodex.ts`: accented `"résumé"` in outcome/boundary prose and `<details>` accordions intentionally deferred to Task 7 (Phase 4).
