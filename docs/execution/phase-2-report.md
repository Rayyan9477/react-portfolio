# Phase 2 Execution Report — Shared Chrome, Per-Slug Data, Epistemic Badges & Homepage Rebalance

> **Phase Scope:** Task 3 (`SiteHeader`, `SiteFooter`, `ProvenanceBadge`, per-slug `src/data/projects/*.ts`, `/work/` mobile fold & `Earlier repositories`) + Task 4 (Homepage first screen, circular portrait vignette, canonical all-8 `workGroups` parity, featured `.tags` & dark-editorial previews, proof/Nobility RCM/Recognition cross-links, scroll-spy font-swap fix) + Fix Rounds 1 & 2 (Grok CLI + Task Reviewer findings).  
> **Branch:** `feat/portfolio-review-fixes`  
> **Commits:** `34b7660`, `d58230f`, `21fd67f`, `3edacc6` (base `e40608b`)

---

## 1. Delivered Changes

### Task 3 (`e40608b..34b7660`)
- Created pure zero-JS `src/components/chrome/SiteHeader.tsx` (always renders `Work · Experience · Skills · Contact` + `Resume` with `<IconDownload />`; marks `Work` `aria-current="page"` on `/work/` and all eight `/work/<slug>/` routes; preserves SPA hash navigation with modified-click passthrough on `/`) and `src/components/chrome/SiteFooter.tsx` (`rayyan.ai | © 2026 Rayyan Ahmed | GitHub · LinkedIn · Contact`).
- Created zero-JS `src/work/ProvenanceBadge.tsx` with three WCAG AA epistemic tokens (`published`: `#103229`/`#34d399`/`#d1fae5` ~12:1; `synthetic`: `#2e2414`/`#eab308`/`#fef08a` ~13:1; `illustrative`: `#1c2541`/`#93c5fd`/`#dbeafe` ~11:1).
- Split monolithic `src/data/work.ts` cleanly into `src/data/projects/{types,solace-ai,auto-apply-ai,prism,medcodex,veridoc,usd-volatility-forecasting,qwen-image-lora,linkedin-mcp}.ts`, keeping `src/data/work.ts` as a thin canonical re-export (`workGroups`, `workPath`, `workProjects`, and types `Evidence`, `ProjectStatus`, `ProvenanceType`, `Step`, `WorkProject`).
- Fixed `/work/` mobile `390 × 844` first screen so the first card (`Solace AI`) fits completely above the fold, and promoted `Earlier repositories` into crisp structured metadata cards.
- Preserved zero `<script>` tags on `/work/` and all 8 `/work/<slug>/` pages (`tests/build/site.test.mjs`).

### Task 4 (`34b7660..d58230f`)
- **Scroll-spy font-swap fix (`src/App.tsx`):** Resolved the pre-existing `[mobile] navigation marks only the section in view` parallel flake caused by late Google Fonts `woff2` swap shifting `#professional-experience` past `lineFor()`. Added `document.fonts?.ready` check with `disposed` cleanup, increased `lineFor()` hysteresis to `padding + 36`, and tracked `lastNavTarget`/`lastNavScrollY` cleanly.
- **Homepage first screen (`src/App.tsx`, `src/index.css`):** Removed `.status-dot`, deduplicated `"Islamabad"` (appearing once in `.location` beside `<strong>AI Engineer at Nobility RCM</strong>`), aligned domain vocabulary, added cool-dark radial vignette (`.portrait-frame::after`) on the circular `border-radius: 50%` portrait, and placed the compact `82px` circular portrait beside `.hero-identity` at `390 × 844` (`y = 134..216`, all 3 `.hero-proof` items visible at `bottom = 742 <= 844`).
- **Canonical Selected Work parity (`src/App.tsx`, `src/work/WorkCard.tsx`, `src/work/work.css`):** Replaced the `slice(0,4)` + `slice(4,7)` homepage subset with all 8 canonical `workProjects` grouped by `workGroups`, exposed `.tags` on featured cards as well as compact cards, harmonized the 4 featured previews into dark-editorial surfaces (~10–12.7:1 contrast), and cut mobile homepage `scrollHeight` from `9,027px` to `6,296px <= 6,800px`.
- **Cross-links & Copy Consistency (`src/App.tsx`, `src/data/profile.ts`, `src/index.css`):** Linked hero `~40%` → `/work/medcodex/` and `Third prize` → `/work/qwen-image-lora/`; added `Prism` & `MedCodex` case-study links beneath Nobility RCM; linked the `Recognition` card to `/work/qwen-image-lora/`; removed repeated bio domain list, trailing H2 periods, and accented `Résumé` on `/`; moved `Skills` dek directly beneath `#skills-title`.

### Fix Rounds 1 & 2 (`d58230f..21fd67f..3edacc6`) — Driven by Grok CLI + Task Reviewers
- **Fix Round 1 (`21fd67f`):**
  - Added `headingTag?: "h3" | "h4"` (default `"h3"`) to `WorkCard.tsx` and passed `headingTag="h4"` from `App.tsx` so Home nests `h2 > h3 > h4` cleanly while `/work/` keeps `h1 > h2 > h3`.
  - Raised mobile `.work-jumps a` from `36px` back to `44px` (`min-height: 44px; padding: 8px 14px`) with full-pill hover border while maintaining `/work/` `Solace AI` card `bottom = 713px <= 844px`.
  - Gated `onFontsReady`'s `hashId === candidate` guard on `Math.abs(window.scrollY - lastNavScrollY) < 8` (Grok Phase 2 minor catch) and pruned dead CSS (`.featured-work`, `.work-secondary`, `.section-heading > p`).
  - Added single `"Islamabad"` occurrence and 1:1 circular portrait assertions in `tests/e2e/portfolio.spec.ts`.
- **Fix Round 2 (`3edacc6`):**
  - Caught by Phase 2 Fix Round 1 Scoped Re-Reviewer: `src/index.css:97-112` styled `h1, h2, h3` only, causing homepage `WorkCard` `<h4>` titles to fall back to bold `Instrument Sans` 700.
  - Added `font-family: var(--serif); font-weight: 400; line-height: 1.08; letter-spacing: -0.01em;` to `.work-card-copy :is(h3, h4)` in `src/work/work.css` and locked it with a computed-style TDD assertion in `tests/e2e/portfolio.spec.ts`.

---

## 2. Verification & Review Summary

- **TDD Evidence:** RED → GREEN confirmed on Task 3, Task 4 (5 failing → passing), Fix Round 1 (2 failing → passing), and Fix Round 2 (`"Instrument Sans"` → `"Instrument Serif"`).
- **CI Gates:** `npm run typecheck`, `npm run format:check`, `npm run build` (192ms, CSS `26.88 kB`), `npm run test:build` (`pass 1, fail 0`, zero `<script>` tags on `/work/*`), and `npm test` (**113 passed, 31 skipped, 0 failed** across 8 workers; plus 9/9 mobile scroll-spy `--repeat-each=3` passes).
- **Independent Reviews:** Task 3 Reviewer (`34b7660`), Task 4 Reviewer (`d58230f`), Phase 2 Fix Round 1 Re-Reviewer (`21fd67f` — caught the `h4` typography regression), and Phase 2 Fix Round 2 Re-Reviewer (`3edacc6` — confirmed `ADDRESSED`, zero new regressions, `Ready to close Phase 2: YES`).
- **Grok CLI (`grok-4.7`) Phase 2 Audit:** Audited `e40608b..d58230f` — 0 Critical, 1 Important (mobile `.work-jumps a` 36px touch target — fixed in `21fd67f`), 3 Minor (`onFontsReady` scroll guard — fixed in `21fd67f`; mobile skills tag size & `.role-links` target height logged below).

### Deferred Minors (For Final Whole-Branch Triage)
- `SiteHeader.tsx`: `activeSection` prop could be narrowed to `NavSection` union type instead of `string`.
- `src/data/projects/*.ts`: repository URLs duplicate `profile.github` base prefix.
- `src/index.css`: mobile `.skills-grid .tags li` uses `0.67rem` (~10.7px) to stay well inside the `6800px` mobile height budget; `.role-links` (`Prism` / `MedCodex`) stays inline line-height sized.
- `WorkPage.tsx:130`: `"Résumé-reported outcome"` on case-study pages — scheduled for alignment to `"Reported outcome"` / `"Resume summary (PDF)"` in Task 5.
