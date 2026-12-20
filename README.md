# Rayyan Ahmed — Generative AI Engineer

A React + TypeScript portfolio with a homepage, a grouped work index, and eight engineering case studies.

## Local development

Requires Node.js 22.12+ (Node 24 LTS recommended) and npm.

```sh
npm ci
npm run dev
```

## Verification

```sh
npx playwright install chromium
npm test
npm run typecheck
npm run format:check
npm run build
npm run test:build
npm audit
```

Playwright launches isolated servers on ports 4180 and 4181. Tests cover desktop and mobile navigation, direct case-study URLs, evidence interactions, keyboard focus, narrow viewports, automated accessibility, résumé download, and the contact form. Contact tests intercept Formspree requests and never send real email. The configured and unconfigured projects skip tests that do not apply. The build smoke test serves the production output and checks routes, redirects, metadata, assets, and the résumé.

## Contact delivery

Without a Formspree form ID, the form prepares a draft and preserves the visitor's message. Visitors can copy any draft. Short drafts also open prefilled in the visitor's email app, while longer drafts have a short link to open the app. The same fallback is available after a failed Formspree submission. The visitor sends the draft from their email app.

For direct delivery, create a Formspree form with the verified portfolio email address as the notification recipient. Copy `.env.example` to `.env.local` and set `VITE_FORMSPREE_FORM_ID` to the ID after `/f/` in the form endpoint. Set the same variable in the intended Vercel environment before building or redeploying. The ID is public browser configuration. Formspree uses the submitted `email` field as Reply-To. After setup, submit one message through the portfolio form and confirm it arrives in the recipient inbox.

## Content and metadata

The November 2026 resume grounds the career history and credentials in `src/data/profile.ts`. The case studies in `src/data/work.ts` link to public documentation or the resume. Prism and MedCodex pair resume-level descriptions with labeled synthetic examples.

Use `Rayyan_Ahmed_AI_Engineer_Resume.docx` as the editable source and `public/Rayyan_Ahmed_AI_Engineer_Resume.pdf` as the canonical download. Older resume versions live under `archive/resumes/` for reference. On Vercel, the former `/resume.pdf` URL redirects to the canonical download.

The homepage is at `/`, the index at `/work/`, and each case study at `/work/<slug>/`. Vite emits static HTML and route-specific metadata for every work route. Case-study controls use native HTML and CSS. To add a case, add it to `src/data/work.ts`, copy a work HTML entry to its slug, and update the sitemap and route tests.

The production domain appears in `index.html`, `public/robots.txt`, `public/sitemap.xml`, and `src/data/profile.ts`. Work-page canonical and social URLs use `profile.site`. `public/social-preview.png` is the shared 1200 × 630 social image.
