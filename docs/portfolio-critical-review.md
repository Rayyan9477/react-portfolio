# Portfolio Critical Review — Rayyan Ahmed (`rayyan.ai`)

> **Audit Basis:** Consolidated multi-model visual and technical hiring review (**Gemini** + **Grok CLI `grok-4.7`**) across all **96 production-build PNG screenshots** (`48` desktop `1440 × 1000` / section crops, `48` mobile `390 × 844` / section crops) captured on December 19, 2026 (bundle: `C:\Users\rayyan9477\Downloads\portfolio-final-review-2026-12-19\`).  
> **Codebase Reference:** [`./codebase-file-map.md`](./codebase-file-map.md)  
> **Grok Audit Archive:** [`./grok-cli-review-summary.md`](./grok-cli-review-summary.md)  
> **Implementation Plan:** [`./superpowers/plans/2026-12-19-portfolio-redesign-and-fixes.md`](./superpowers/plans/2026-12-19-portfolio-redesign-and-fixes.md)

---

## 0. Intent, Audience & Evaluation Objectives

- **Audience:** Hiring managers, engineering leads, and potential clients evaluating **Rayyan Ahmed** as a **Generative AI Engineer**.
- **Core Goal:** Present a distinctive, credible portfolio whose project work is easy to find, scan, and technically evaluate — anchored by the positioning thesis *"I build AI for work that needs checking."*
- **Evaluation Lens:** Senior product designer + technical hiring manager judging:
  1. Visual craft, typography, layout rhythm, and responsive execution (`1440 × 1000` desktop, `390 × 844` mobile).
  2. Discoverability of projects, résumé, and contact paths.
  3. Epistemic clarity: how cleanly each page distinguishes **what is demonstrated**, **what is illustrative/synthetic**, and **what is supported by linked sources** (especially private enterprise projects **Prism** and **MedCodex** vs. the six public/open-source/published projects).
  4. Simulated contact form UI states (`sending`, `success`, `error`, `timeout`).
- **Strict Grounding Rule:** Copy and recommendations rely solely on evidence visible in the 96 screenshots and verified source code — no invented metrics, screenshots, product features, client details, or testimonials. Unmeasured runtime properties (keyboard behavior, screen-reader output, email delivery, contrast ratios, performance) are explicitly flagged as **hypotheses**.

---

## 1. Consolidated Scorecard

| Dimension | Final Score | Gemini | Grok 4.7 *(batches)* | Specific Reason |
| --- | :---: | :---: | :---: | --- |
| **Design** | **7 / 10** | 7 | 6–7 | Cohesive dark `#0b1018` palette, editorial condensed-serif + clean-sans pairing, and generous breathing room (`desktop-home.png`, `src/index.css`); weakened by pastel thumbnail temperature clash (`desktop-selected-work.png`, `src/work/work.css:136-214`), a stark warm-beige headshot background, large desktop voids on inner pages, and wide empty color-slab accordions. |
| **UX** | **5 / 10** | 6 | 5–6 | Strong contact failure draft-preservation flow (`src/components/contact/contact.tsx`), but Home (`src/App.tsx`) and `/work/` (`src/work/WorkPage.tsx`) expose different nav bars and different project groupings, primary external links sit at the bottom of case studies, native `<details name="workflow-steps">` accordions hide earlier steps needed for traceability, and mobile Home runs **9,027 px** tall with a clipped portrait above the fold. |
| **Branding** | **7 / 10** | 7 | 6–7 | `"I build AI for work that needs checking."` + `rayyan.ai` is a sharp, memorable positioning point of view, undercut by `rayyanahmed265@yahoo.com` (`src/data/profile.ts:7`), mismatched Home vs. inner headers/footers, and detached third-person copy (`"The repository documents..."`). |
| **Originality** | **4 / 10** | 5 | 4–6 | Quiet editorial restraint differentiates the site from flashy AI portfolios, yet **all eight case studies collapse into one rigid 5-band chassis** (`src/work/WorkPage.tsx:71-184`) where Solace AI, Auto Apply AI, Prism, and MedCodex differ primarily by pastel tint. Only Veridoc has a domain-specific interactive widget. |
| **Accessibility *(visible in screenshots)*** | **5 / 10** | 6 | 4–6 | Clear vertical reading order, persistent form labels, and existing axe-core CI scans (`tests/e2e/portfolio.spec.ts`, `tests/e2e/work.spec.ts`), dragged down by a bright mint **`Skip to content` control overlapping text/links in 6 mobile captures** (`src/index.css:213-225`), color-only status channels (contact states, USD `<meter>` Weeks 1–3), and untested visual/runtime hypotheses. |
| **Professional Credibility** | **5 / 10** | 5 | 5–7 | Disciplined epistemic honesty around synthetic data, private baselines, and non-clinical scope is rare and refreshing, **but zero of the eight case studies show a single real project artifact** — not even sample outputs for a 3rd-prize image-generation LoRA (`src/work/ProjectEvidence.tsx:107-116`) — while missing role/employer/timeline metadata and copy-ahead-of-pixels mismatches erode scrutiny-level trust. |

---

## 2. First Impression & Navigation

### First 5 Seconds
- **Desktop (`1440 × 1000`, `desktop/first-screen/desktop-home.png`, `src/App.tsx:163-217`):** Clearly communicates `Rayyan Ahmed`, `GENERATIVE AI ENGINEER`, `"I build AI for work that needs checking."`, domains (`medical coding, financial analysis, document extraction, browser automation`), stack (`LangGraph, RAG, and evaluation`), `AI Engineer at Nobility RCM`, two CTAs (`Explore my work ↓`, `Let's talk ↗`), header `Resume ↓`, and three stat blocks (`2+ years`, `~40%`, `Third prize`).
  - **Friction:** `"Islamabad"` is duplicated within ~180 px (`.hero-focus` line 174 and `.location` line 190); `AI Engineer at Nobility RCM` sits dimmed beneath buttons; `"~40% — Medical-coding efficiency improvement, as reported in my résumé"` isn't linked to MedCodex; `.status-dot` beside `GENERATIVE AI ENGINEER` can read as an unexplained availability dot; `"Browse all eight projects"` is half-clipped at the bottom cut.
- **Mobile (`390 × 844`, `mobile/first-screen/mobile-home.png`):** Name, thesis, domains, CTAs, and `AI Engineer at Nobility RCM` fit above the fold, **but the circular headshot is sliced in half across the bottom edge**, pushing all three proof stats and all projects below the fold. *(Note: `src/assets/my-logo.webp` has black corners, so keep the portrait circular per [`./portfolio-trends-2026.md`](./portfolio-trends-2026.md).)*

### Finding Work, Résumé & Contact
- **Work:** Reachable via `Work` nav, `Explore my work ↓`, and `Browse all eight projects ↗`.
  - **Two conflicting maps:** `src/App.tsx:235,242` displays **7 of 8** projects (`slice(0, 4)` + `slice(4, 7)`, silently omitting **LinkedIn MCP**) and puts **Veridoc** under *"Document intelligence, forecasting & model training."* `src/work/WorkPage.tsx:36-52` displays all **8** projects and puts **Veridoc** under *"Enterprise workflows & documents"* with Prism and MedCodex.
  - **Navigation & footer drift across routes:** `src/App.tsx:126-161` has `Work · Experience · Skills · Contact` + `Resume ↓` and an icon footer with `© Year Rayyan Ahmed`; `src/work/WorkPage.tsx:192-225` drops `Skills`, clears `aria-current` on `/work/<slug>/`, and renders a different `work-footer` (text links, no copyright).
- **Résumé:** Always reachable via header `Resume ↓` plus `Download full resume ↓` in Experience (`src/App.tsx:271`). Spelling drifts (`Resume` unaccented in header vs. `résumé` / `Résumé` in body and Sources), and `FiArrowDown` (`↓`) is overloaded across PDF download and in-page scroll anchors.
- **Contact:** Reachable via `Contact` nav and `Let's talk ↗` (misusing `FiArrowUpRight` for an on-page anchor). Contact left column has email + `Copy email` + `Connect on LinkedIn`, omitting `GitHub`.

### Harder to Scan on a Phone (`390 × 844`)
- **9,027 px homepage length** (`mobile/full-page/mobile-home.png`, ~10.7 viewports): two-row header consumes ~113 px (~13.5% height), Selected Work is `2,739 px`, Skills is `1,460 px`.
- **`Skip to content` overlay obstruction:** Covers project eyebrow, skill heading, LinkedIn link, and email local-part across six scrolled mobile captures (`mobile-selected-work.png`, `mobile-skills.png`, `mobile-contact-ready.png`, `mobile-success.png`, `mobile-error.png`, `mobile-timeout.png`) due to `.skip-link:focus` at fixed `top: 10px` (`src/index.css:213-225`).
- **Mobile Work index first screen** (`mobile/first-screen/mobile-work.png`): 3 stacked jump links repeat `"AI products & automation"` right above the section heading, clipping Solace AI's chips at the fold.
- **Case-study mobile folds & tall evidence cards:** Every mobile case study first-screen cuts off evidence content (slicing *"step"* in `mobile-auto-apply-ai.png` and badge edge in `mobile-prism.png`); tall single-column cards clip footnotes in `mobile-qwen-image-lora-default.png`, `mobile-veridoc-invoice-total.png`, and `mobile-veridoc-issue-date.png`.

---

## 3. Project-by-Project Review (All 8 Case Studies)

### Cross-Site Provenance Summary
- **What works:** Honest epistemic boundaries prevent anyone from mistaking synthetic flows for live clinical/financial data; `/work/*` pages work with zero JavaScript (`tests/build/site.test.mjs:80`, `tests/e2e/work.spec.ts:135`).
- **Core systemic weaknesses:**
  1. **Zero real on-page artifacts** across all eight pages (7 fictional/synthetic widgets + 1 number-only model-card grid).
  2. **Badge colors follow `data-motif` tint instead of epistemic type (`src/work/work.css:379-404`):** `Qwen-Image LoRA`'s **real published** badge (`From the published model card`) shares the exact cream color (`#ede2c6`) with `Prism`'s fictional `Synthetic example`.
  3. **Zero role / employer / timeline / team-split metadata** on any case study (Prism and MedCodex never mention `Nobility RCM`).

---

### 3.1 Solace AI (`src/data/work.ts:52-101`)
- **Demonstrated vs. Illustrative vs. Linked:** 3-row exclusive `<details>` accordion labeled `Illustrative mobile flow` (`Check in` → *"Choose a mood"*, `Reflect` → *"Look back on a check-in"*, `Journal` → *"Write a private reflection"*). No phone UI, mood picker, or fictional entry is rendered despite copy saying *"This example uses a fictional check-in."* Linked sources: `Platform repository` (`Solace-AI`) and `Mobile repository` (`Solace-AI-Mobile`).
- **Role, Decision & Outcome:** Detached README voice (*"The React Native project documents..."*). `The decision` only describes screen separation with no trade-off. **Major gap:** titled **Solace AI**, names `Chat` in prose, yet has **zero Chat walkthrough state and zero mention of any AI/LLM component**. Also breaks `/work/` intro promise (*"Each case explains an engineering decision"*). Minor copy drift: `"reflection"` duplicated across title, `Reflect`, and `Journal`; `"mobile project"` (Step 1) vs. `"mobile repository"` (Step 3).
- **Strongest evidence:** Candid scoping (explicit sample-data disclosure and non-clinical disclaimer) + two linked public repos.
- **Single highest-impact change:** Replace the empty 3-row text banner with framed React Native screen captures from `Solace-AI-Mobile` (marking wired vs. sample-data screens) and explicitly explain (or honestly remove) the AI/Chat layer.

### 3.2 Auto Apply AI (`src/data/work.ts:103-159`)
- **Demonstrated vs. Illustrative vs. Linked:** Labeled `Illustrative run · fictional listing` + `"visits no job board, sends no material, and makes no claim about live application success."` Linked source: `Repository and run modes` (`AutoApply-AI-Agentic-Browser-Automation-for-Job-Search`).
  - **Phantom-artifact leaks:** `result` states *"The run sheet mirrors those boundaries with a fictional job and draft,"* `Discover` mentions *"role requirements,"* `Tailor` declares *"Draft ready for inspection,"* and `Review` says the run *"stops here"* — yet **no run sheet, requirements, draft, live-mode-off badge, or blocked continuation appears** in the 4-row `<details>` accordion.
- **Role, Decision & Outcome:** Impersonal `"The project combines..."`, though stack (`Browser Use`, `Playwright`, `LiteLLM`, `Redis`) is concrete. `The decision` (separating `run_mode` from `application_status` + surfacing human-intervention states) is strong agent-safety engineering; outcome cites unit tests and simulation defaults off-page.
- **Strongest evidence:** The run-mode vs. application-status invariant + `Status: simulated / No application was submitted` (`desktop-auto-apply-ai-simulated-result.png`) paired with unit-tested human-intervention behavior in the linked repo.
- **Single highest-impact change:** Render a real structured zero-JS **run sheet** (listing fields, draft status without claiming live generation, visible human-review pause, explicit live-mode-off indicator, and separated mode/status values copied verbatim from the repo).

### 3.3 Prism *(Private Enterprise Work — `src/data/work.ts:161-206`)*
- **Demonstrated vs. Illustrative vs. Linked:** Unmistakably labeled `Private enterprise work` + `Synthetic example`. Sole source is `Résumé summary (PDF)`.
  - **Interaction contradiction & copy ahead of pixels:** Step 3 (`Narrative`, `desktop-prism-narrative.png`) claims *"A reviewer can trace the sentence to both inputs"* while `<details name="workflow-steps">` **collapses and hides both `Input` and `Calculation`**. `Input` mentions *"period and filters"* and `Narrative` mentions *"reporting context"*, neither of which exists on screen (`120 invoices · 6 late` → `6 ÷ 120 = 5%` → `5% of invoices were late`).
- **Role, Decision & Outcome:** Missing employer (`Nobility RCM`), dates, and solo vs. team split. Core design decision (separating deterministic calculation from LLM narrative with Text-to-SQL, capability-aware MCP tool routing, provenance, evaluation gates) is strong, **but `6 ÷ 120 = 5%` inside a collapsing flashcard is too thin** to reflect that depth.
- **Strongest evidence:** Deterministic-calculation-vs-LLM-narrative separation (`desktop-prism-calculation.png`) with strict private-data boundaries.
- **Single highest-impact change:** Replace the exclusive accordion with a **simultaneous zero-JS 3-stage provenance trace** keeping counts, calculation, and narrative visible together (removing references to absent period/filter controls) and connect Prism explicitly to `AI Engineer · Nobility RCM`.

### 3.4 MedCodex *(Private Enterprise Work — `src/data/work.ts:208-252`)*
- **Demonstrated vs. Illustrative vs. Linked:** Clear privacy and scope boundaries (`Private enterprise work`, `Synthetic example`, *"contains no patient records"*, *"Clinical correctness was outside the scope of this portfolio example"*). Sole source is `Résumé summary (PDF)`.
  - **Two concrete bugs:** (1) `The problem` says *"Missing evidence should remain visible during review,"* yet `<details name="workflow-steps">` **hides the clinical quote** (`“Follow-up visit. Procedure details unavailable.”`) during `Check support` and `Escalate`; (2) `boundary` footnote references *"The reported figure describes workflow efficiency"* **before** `~40%` appears lower down in `Engineering`.
- **Role, Decision & Outcome:** Missing `Nobility RCM` context, timeline, and team split; `AI observability` chip is never explained in prose. `The decision` (splitting extraction, ICD-10-CM/CPT/HCPCS candidate generation, and consistency checks with retry/escalation + PHI masking + audit trails) and `~40%` workflow efficiency metric are strong, though `Check support` and `Escalate` largely repeat each other.
- **Strongest evidence:** Safe abstention/escalation (`desktop-medcodex-escalate.png`: *"The example produces no billing code"*) paired with the LangGraph architecture and honestly scoped `~40%` efficiency metric.
- **Single highest-impact change:** Pin the synthetic clinical note visibly alongside distinct `Support Check` and `Escalation Outcome` panels inside a **simultaneous zero-JS escalation trace** (titled as the insufficient-support path), structurally distinct from Prism, and introduce `~40%` + `Nobility RCM` above the footnote.

### 3.5 Veridoc (`src/data/work.ts:254-307`)
- **Demonstrated vs. Illustrative vs. Linked:** **Best interactive evidence widget on the site** — zero-JS radio + CSS `:has()` highlights regions on `EXAMPLE INVOICE` and displays page/block coordinates (`src/work/ProjectEvidence.tsx:44-76`). Explicitly labeled `Synthetic invoice`. Linked sources: `Product overview` and `Implementation status` (neither explicitly says GitHub/code).
  - **Copy-vs-demo mismatch:** `The problem` frames the challenge as distinguishing **a subtotal from the final amount**, yet `EXAMPLE INVOICE` has no subtotal. `implementation` and `result` mention `validation state` and `confidence signals`, absent from the widget.
- **Role, Decision & Outcome:** Detached third-person voice (*"The project documentation describes..."*); mentioning *"working development features from flag-gated and planned work"* without specifying which features currently work weakens confidence. Chips (`Vision-language models`, `PDF parsing`, `Bounding boxes`, `Validation`) name zero concrete libraries or models.
- **Strongest evidence:** Working zero-JS 3-state synchronized field-to-region provenance interaction (`desktop-veridoc-invoice-total.png`) with crisp accuracy disclaimer.
- **Single highest-impact change:** Fix the mobile `+23px` wrap/clip (`ProjectEvidence.tsx:59`), align `The problem` & validation copy strictly to the rendered invoice (or embed a verified Source View capture from `Agentic-Document-Extraction-PDF`), rewrite `What I built` in first-person separating shipped vs. planned features, and label the GitHub link explicitly.

### 3.6 USD Volatility Forecasting MLOps (`src/data/work.ts:309-334`)
- **Demonstrated vs. Illustrative vs. Linked:** Static 4-row `<meter>` chart (`Week 1: 0.08` → `Week 4: 0.31 · above threshold`) labeled `Synthetic monitoring series` (*"uses invented drift scores... provides no historical result, model performance estimate, or trading signal"*). Linked source: `Pipeline repository` (`MLOps-Pipeline-for-USD-Forecasting`).
  - **Chart & naming defects:** Cites `illustrative threshold 0.25` with **no drawn vertical threshold marker** and no x-axis; `<meter low={0.15}>` (`ProjectEvidence.tsx:92`) turns Week 3 (`0.18`) yellow with no legend/rule and leaves Weeks 1–3 color-only; `"drift score"` is unnamed; H1 says `USD Volatility` while lede/body say `EUR/USD`.
- **Role, Decision & Outcome:** Passive `"The repository documents..."` voice; strong MLOps stack (`XGBoost`, `FastAPI`, `MLflow`, `DVC`, `Airflow`, `Prometheus`, `Grafana`) though `Prometheus` and `Grafana` are missing from `stack`. Candid local-vs-hosted scope note omits which tools are hosted and links no hosted endpoint.
- **Strongest evidence:** Time-ordered validation + separating input-distribution drift from prediction errors across a real MLOps stack, plus honest local-vs-hosted scoping.
- **Single highest-impact change:** Draw the `0.25` vertical threshold marker + scale + Week 1–4 text statuses (and embed a real pipeline/Grafana/MLflow visual from the repo if verified), align `EUR/USD` in H1, and add `Prometheus` + `Grafana` chips (marking Local vs. Hosted only from verified repo facts).

### 3.7 Qwen-Image LoRA (`src/data/work.ts:336-382`)
- **Demonstrated vs. Illustrative vs. Linked:** **Strongest external validation in the portfolio** — `From the published model card` anchors real training figures (`12,917` examples, `40` categories, `512 → 768`, `1 × RTX 3090`, `1.7 GB`, `Qwen-Image-2512`), backed by `Model card and output comparisons`, `Dataset card`, and `Archived leaderboard screenshot`.
  - **Biggest missed opportunity on the site:** This is a **3rd-prize advertising/product image-generation fine-tune** whose problem explicitly asks readers to judge composition, light, and consistency against the base model — yet **zero generated images appear on the page**.
- **Role, Decision & Outcome:** Best first-person ML depth (`"Caching text encodings let me unload the encoder..."`, `63h @ 512 px` + `17h @ 768 px`, quantized inference garbling output → `bf16` requirement). **Terminology mismatch:** titled `LoRA` everywhere, then calls it `"the trained DoRA adapter"` in `implementation` with zero explanation. Third-prize placement is buried in Column 3 of `Engineering`.
- **Strongest evidence:** Verifiable single-GPU ML engineering + quantization failure lesson backed by third-party competition placement (`Third prize`) and public weights/dataset.
- **Single highest-impact change:** Embed verified **Base vs. Fine-Tuned output image comparisons** from the Hugging Face showcase gallery directly in the evidence card (with explicit `width`/`height` and model-card attribution), switch mobile stats to a `2 × 3` grid (`work.css:682`), reconcile `LoRA` vs. `DoRA`, and surface `Third prize` in the hero.

### 3.8 LinkedIn MCP (`src/data/work.ts:384-407`)
- **Demonstrated vs. Illustrative vs. Linked:** Two static monochrome JSON `<pre>` blocks (`Fixture request` / `Fixture result` for fictional `"Data Engineer"` at `"Sample Studio"`) labeled `Illustrative request and response` with explicit no-credentials/no-network-calls disclaimer. Linked source: `MCP repository` (`linkedin_mcp`).
- **Role, Decision & Outcome:** **Weakest ownership copy in the portfolio** — `implementation` and `result` only narrate the fixture itself rather than what Rayyan built. Subtitle promises `"job discovery and related LinkedIn data through structured tools"` (plural), yet only one simplified 3-field `search_jobs` fixture appears and omitted fields aren't marked. Separates discovery (`LinkedIn MCP`) from automation (`Auto Apply AI`), though `Auto Apply AI` isn't linked.
- **Strongest evidence:** Safe fixture disclosure + clean separation of discovery (`LinkedIn MCP`) from browser automation (`Auto Apply AI`) + public `MCP repository`.
- **Single highest-impact change:** Rewrite `What I built` and `The decision` around the implemented MCP server (documented `search_jobs` inputs, explicitly marked omitted fields copied from `linkedin_mcp`, and direct link to `/work/auto-apply-ai/`).

---

## 4. Visual, Responsive & UI State Critique

### Typography & Micro-Copy
- Condensed serif tightens on small subheadings/digits/parentheticals (`Data Scientist (Machine Learning)` in `desktop-experience.png`, `1` vs. `l` in `Qwen-Image-2512` in `mobile-qwen-image-lora-default.png`, tight `.work-hero h1 { line-height: 0.94 }` crowding `y` into `F` on `desktop-usd-volatility-forecasting.png`).
- Cramped middot spacing (`0.31·above threshold`, `Top left·Page 1·Header block`, `1.7 GB LoRA ·12,000+ images`).
- Mobile single-word orphan headings (`...step by / step`, `...back to the / page`, `...at a / glance`).
- Editorial drift: `Resume` vs. `résumé`, `How I work` vs. `Experience, in practice.`, `financial analysis` vs. `analytics`, `document extraction` vs. `intelligence`, `Wellbeing` vs. `Mental wellbeing` vs. `mental health`.

### Hierarchy, Spacing & Color
- **Inverted stack hierarchy on Home:** Top 4 featured cards hide tech pills (`WorkCard.tsx:47`) while the 3 secondary cards show them; `/work/` shows pills on all 8.
- **Desktop dead zones:** Right ~45% blank in every case-study hero and `/work/` intro; sparse left column in `How I work` and `Contact`; huge empty `Sources` band holding 1–2 links; 55–70% empty pastel banners in desktop accordions.
- **Tech-pill parent flip:** Under Column 1 (`The decision`) on desktop vs. under Column 3 (`Scope & outcome`) on mobile (`WorkPage.tsx:135`).
- **Unconnected links & unbacked skills:** `Recognition` doesn't link to `/work/qwen-image-lora/`; `Nobility RCM` bullets don't link to `/work/prism/` or `/work/medcodex/`; `Skills` lists `Harness Engineering` and `Deep Agents` (`profile.ts:73,79`) with zero mention across the 8 case studies; `Earlier experiments` (`OCR App`, `Speech Emotion Classification`) lack context; early 3–4 month roles (`OZIBOOK`, `Digital Empowerment Networks`) omit engagement type.
- **Color clash & arrow overload:** 3 loud pastel thumbnails + 1 dark navy thumbnail (`Auto Apply AI`) in Selected Work (`work.css:136-214`); bright beige wall behind portrait; bright provenance pills overpowering dark evidence cards; `↓` reused for download + scroll; `↗` reused for external + internal (`Let's talk`, `Browse all eight projects`) + submit button (`Send message`, `Sending…`); `.text-link { gap: 12px }` detaches `↗` outside underlines.

### Responsive Bugs
1. **`Skip to content` overlay collision** in 6 mobile captures (`src/index.css:213-225`).
2. **Veridoc mobile `+23px` layout shift & disclaimer clip** (`712px → 735px`) on alternate radio states (`ProjectEvidence.tsx:59`).
3. **Qwen mobile 1×6 evidence height overflow** clipping `"directly."` (`work.css:682`).
4. **Mobile pagination vertical misalignment** (`work.css:337`, `align-items: center`).
5. **Tight mobile email + `Copy email` spacing** at `390px`.

### Simulated Contact Form States (`src/components/contact/contact.tsx`)
- **Sending:** Keeps `↗` on `Sending…`, duplicates copy (`Sending your message…`) in confirmation-mint green, and leaves `readOnly` inputs looking indistinguishable from editable inputs. *(Preserve `readOnly` + `aria-disabled` focus contract — style `[readOnly]` inputs visually muted instead of switching to native `disabled`!)*
- **Success:** Wipes fields while keeping active bright-mint `Send message ↗`, looking almost identical to empty `idle` ready state except for one caption underneath.
- **Error & Timeout (`error` / `unconfirmed`):** Present-tense `"Your message is submitted through Formspree"` (`line 204`) contradicts `"could not be sent"` / `"We couldn’t confirm delivery"`; unframed coral text without icon sits under unchanged primary `Send message ↗` (inviting duplicate sends on Timeout); Timeout shifts pronoun to `"We"` (`line 244`); `Copy draft` and `Open email draft` stack vertically instead of pairing inside a framed recovery callout.

### Hypotheses Requiring Live Verification
- **Accessibility / Contrast / Screen Readers:** Verify `.skip-link:focus-visible` behavior on mobile scroll/submit, visible focus rings on all zero-JS `/work/*` controls, screen-reader announcements on Contact status/alert changes, and WCAG 2.1 AA contrast on muted metadata, dates, pill borders, yellow/coral drift states, and contact alerts. *(Note: `portfolio.spec.ts` and `work.spec.ts` already run `@axe-core/playwright`, which we will expand to cover all new states and explicit contrast assertions.)*
- **Email Delivery & Performance:** Verify live Formspree submit/timeout behavior, `mailto:` draft truncation (`maxDraftUrlLength = 1800`), and Lighthouse mobile `CLS ≤ 0.05` & `LCP ≤ 2.5s`.

---

## 5. Preserved Design Decisions (Do Not Break)

- Dark midnight palette (`#0b1018` / `#101823`), restrained mint accent (`#82e6c4`), subtle top-right radial glow, editorial `Instrument Serif` + `Instrument Sans` + `JetBrains Mono` typography, and circular portrait mask.
- Hero positioning thesis (`"I build AI for work that needs checking."`) and Contact headline (`"Have a problem worth solving?"`).
- Zero-JavaScript static HTML architecture on `/work/` and `/work/<slug>/`.
- Honest provenance/synthetic/private/non-clinical boundaries and refusal to invent metrics, clients, features, or testimonials.
- Nobility RCM experience bullet specificity, 4-quadrant Skills taxonomy, Veridoc's zero-JS synchronized field-to-region interaction, and Contact form draft preservation (`Copy draft` + `Open email draft`, `readOnly`/`aria-disabled` focus retention, and Formspree privacy warning).
