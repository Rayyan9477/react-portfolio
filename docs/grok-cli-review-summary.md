# Grok CLI (`grok-4.7`) Independent Review & Plan Stress-Test Archive

> **Tool & Mode:** `grok 1.0.116` (`grok-4.7`), read-only headless mode (`--permission-mode plan --no-memory --disable-web-search --no-subagents`), inspecting all **96 production-build PNGs** in 4 independent batches without exposure to Gemini's audit, followed by an adversarial Staff-level stress-test of the implementation plan.  
> **Consolidated Review:** [`./portfolio-critical-review.md`](./portfolio-critical-review.md)  
> **Codebase Map:** [`./codebase-file-map.md`](./codebase-file-map.md)  
> **Implementation Plan:** [`./superpowers/plans/2026-12-19-portfolio-redesign-and-fixes.md`](./superpowers/plans/2026-12-19-portfolio-redesign-and-fixes.md)

---

## 1. Visual Review Batch Coverage & Provisional Grok Scorecards

| Batch | Scope | PNGs | Design | UX | Branding | Originality | A11y (visible) | Credibility |
| --- | --- | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **Batch 1** | Home, Work Index, Homepage Sections, Contact States | 26 | 7 | 6 | 7 | 6 | 4 | 7 |
| **Batch 2** | Solace AI, Auto Apply AI | 22 | 6 | 5 | 6 | 4 | 6 | 5 |
| **Batch 3** | Prism, MedCodex *(private enterprise)* | 20 | 7 | 5 | 7 | 4 | 6 | 5 |
| **Batch 4** | Veridoc, USD Volatility, Qwen-Image LoRA, LinkedIn MCP | 28 | 7 | 6 | 7 | 5 | 6 | 6 |
| **Total** | **Full Site (Desktop `1440×1000` + Mobile `390×844`)** | **96** | **7** | **5–6** | **7** | **4–5** | **4–6** | **5–6** |

---

## 2. Unique High-Signal Catches Added by Grok 4.7 *(Pixel- & Code-Verified)*

1. **Home vs. `/work/` taxonomy contradiction:** Veridoc sits in *"Document intelligence, forecasting & model training"* on Home (`src/App.tsx:240-245`) but moves to *"Enterprise workflows & documents"* on `/work/` (`src/data/work.ts:256`).
2. **Epistemic badge color collision:** `From the published model card` on `Qwen-Image LoRA` (real published data) shares the exact same cream color (`#ede2c6`) as `Synthetic example` on `Prism` because `src/work/work.css:395-399` couples badge color to `data-motif` rather than claim type.
3. **Contact Formspree helper-text contradiction & timeout risk:** Present-tense `"Your message is submitted through Formspree"` (`src/components/contact/contact.tsx:204`) sits directly above `"could not be sent"` / `"We couldn’t confirm delivery"`; keeping `Send message` as the primary CTA on Timeout invites duplicate sends; `success` looks nearly identical to empty `idle` ready state.
4. **Prism & MedCodex interaction self-contradictions:** Native exclusive `<details name="workflow-steps">` (`src/work/ProjectEvidence.tsx:32`) collapses Prism's inputs when `Narrative` claims traceability and hides MedCodex's clinical quote when `The problem` explicitly requires missing evidence to remain visible. Prism's `Input`/`Narrative` captions also mention *"period and filters"* and *"reporting context"* not rendered on screen.
5. **Responsive tech-pill parent flip across all 8 case studies:** `<ul className="tags">` (`src/work/WorkPage.tsx:135`) visually attaches under Column 1 (`The decision`) on desktop and jumps under Column 3 (`Scope & outcome` / `Résumé-reported outcome`) on mobile.
6. **Solace AI internal copy drift & `/work/` promise break:** `"reflection"` is duplicated across card title, `Reflect`, and `Journal`; `"mobile project"` (Step 1) drifts to `"mobile repository"` (Step 3); Solace's `/work/` card describes product screens rather than an engineering decision.
7. **Auto Apply AI `Tailor` & `Review` UI leaks:** `"Draft ready for inspection"` reads as if generation occurred without showing a draft; `Review` claims the run stops while leaving `Simulated result` unlocked with no visible `live mode: off` indicator.
8. **Homepage copy & cue drift:** `.status-dot` beside `GENERATIVE AI ENGINEER` can read as an availability indicator; early 3–4 month roles (`OZIBOOK`, `Digital Empowerment Networks`) omit engagement type; heading punctuation (`How I work` vs. `Experience, in practice.`) and domain terms (`financial analysis` vs. `analytics`, `document extraction` vs. `intelligence`) drift.
9. **USD Volatility hosted-vs-local scope & color-only bars:** Chips omit `Prometheus`/`Grafana` and don't indicate hosted vs. local scope; native `<meter low={0.15} high={0.25}>` (`ProjectEvidence.tsx:92`) colors Week 3 yellow with no text status on Weeks 1–3 and no drawn `0.25` threshold line.
10. **Originality litmus test:** *"With the titles covered, a cropped evidence panel should still identify its project."*

---

## 3. Productive Divergence Between Gemini and Grok

| Topic | Grok 4.7 Stance | Gemini Stance | Resolution for Planning |
| --- | --- | --- | --- |
| **Résumé-reported hedges (`"as reported in my résumé"`, `"Résumé-reported outcome"`)** | Keep the literal hedge and explicitly split Prism/MedCodex copy into *"Shown in this example"* vs. *"Résumé-reported, method private."* | First-person self-citation (`"as reported in my résumé"`) sounds circular/AI-filtered; replace with direct first-person ownership + `"at Nobility RCM (private baseline)"`. | Locked via Task 0 Decision Table (`docs/codebase-file-map.md`); default recommendation is **first-person ownership + `Nobility RCM` + explicit `(private baseline)` scope + simultaneous synthetic traces**. |

---

## 4. Minor Grok Visual Slips Filtered Out During Cross-Check

All four items below were checked against the PNGs and source code and excluded from the consolidated review:

1. **LoRA size:** Grok Batch 1 transcribed `1.7 GB LoRA` (`src/data/profile.ts:24`) as `17 GB LoRA`.
2. **Work index 3rd row:** Grok Batch 1 described `Models & ML infrastructure` as having a blank 3rd grid cell (actual CSS `repeat(auto-fit, minmax(min(100%, 270px), 1fr))` renders two full 50% cards).
3. **Hero third prize caption:** Grok Batch 1 stated `"Third prize"` was unnamed in `desktop-home.png` (actual pixels show `Qwen-Image LoRA Training Competition` directly underneath).
4. **Mobile USD Week 4 label placement:** Grok Batch 4 noted `"0.31 · above threshold"` sat *on* the coral bar (actual pixels show it right-aligned cleanly *above* the bar).

---

## 5. Grok CLI Adversarial Stress-Test of Implementation Plan

Before finalizing [`./superpowers/plans/2026-12-19-portfolio-redesign-and-fixes.md`](./superpowers/plans/2026-12-19-portfolio-redesign-and-fixes.md), `grok` (`grok-4.7`) audited the initial plan draft against all review documents and caught **5 structural improvements** that were incorporated (alongside real codebase invariants discovered in `R:\Repo\react-portfolio`):

1. **Task 0 Repo-Fact & Decision Lock Table:** Expanded Task 0 into a complete importable decision + verified-fact table (locking Home set, `Resume` spelling, heading punctuation, footer pattern, hex provenance badge tokens, Auto Apply repo enums, LinkedIn omitted fields, USD drift metric/host split, and verified asset paths — with non-fabricated fallbacks wherever an item is `unavailable`).
2. **Split Task 6 into 6A / 6B / 6C + Decoupled Task 3 from Task 4:** Split the 6-project public evidence task into **Task 6A** (Veridoc + USD Volatility), **Task 6B** (Auto Apply AI + LinkedIn MCP), and **Task 6C** (Qwen-Image LoRA + Solace AI), split project data per slug under `src/data/projects/` to avoid merge conflicts, and made **Task 4** the sole owner of Homepage changes while **Task 3** owns shared chrome, `/work/`, and canonical data.
3. **Closed Spec Coverage & Regression Gaps:** Added explicit tests for `/work/` mobile fold & jump links, mobile case-study first-screen unclipped badges/headings, ready-state `Send message` / `Explore my work` / `Sources` arrows, mobile homepage height ceiling (`≤ 6,800px`), preserved-design guardrails in Global Constraints, and re-running Task 5 fold + Task 1 pagination tests after Tasks 6A, 6C, and 7.
4. **Hardened Evidence-Grounding & Keyboard Tests:** Gated every asset/field check strictly on Task 0 (forbidding placeholder images or invented rows/enums), added explicit keyboard/focus/scroll-invariance assertions directly into Tasks 6A, 6B, and 7 (honoring the zero-JS static HTML invariant on `/work/*`), and added a structural-distinction check between Prism and MedCodex.
5. **Unified Metrics & Capture Matrix:** Aligned `CLS ≤ 0.05` across Review Focus and Task 8, added an explicit `LCP ≤ 2.5s` check, and enumerated an updated **84-PNG** post-refactor visual verification matrix.
