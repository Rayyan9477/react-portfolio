# Portfolio direction, December 2026

Research for the Rayyan Ahmed site. The page stays a one-page recruiting portfolio. These notes record what was used and what was left out.

## What current engineering portfolios do

Colorlib’s 29 September 2026 survey of developer portfolios says a strong site shows the work before the biography: a handful of real projects, a line or two on each, a link to the product or the code, plus a résumé and a contact path one click away. Brittany Chiang’s site is cited there as dark, minimal, and one page, with the role stated above the fold. Tania Rascia and Arpit Bhayani are cited for giving projects a source link and a one-line explanation when the work is hard to screenshot. Source: [21 Best Developer & Software Engineer Portfolios (2026)](https://colorlib.com/wp/developer-portfolios/).

Weekday’s 12 November 2026 roundup says the best personal sites do three things quickly: say who you are and which role you want, show three to five projects with real results, and make contact easy. One pattern it recommends for engineers is a single scroll with the hero, three projects, skills, and contact, and one concrete result on each project. Source: [30 Portfolio Website Examples (2026)](https://www.weekday.works/post/portfolio-website-examples).

Social Design House’s October 2026 guide says a tech portfolio should use a dark, readable layout, a hero that names the specialty, and three to five case studies with measurable results. It treats terminal styling as familiar to engineers, and treats WebGL as a fit only when the specialty is creative front-end. Source: [Software Developer Portfolio Website Design Ideas](https://www.socialdesignhouse.com/post/portfolio-website-for-software-developer).

Synqro’s October 2026 review of award-winning sites notes that the bento grid is now a standard way to show several items without a stack of identical sections. The same review treats Bruno Simon’s Three.js portfolio as a demonstration of 3D skill, not as a template for every engineer. Source: [Best website designs 2026](https://synqro.co/blog/best-websites).

Awwwards’ Site of the Day on 29 November 2026 was an experimental VHS portfolio. That kind of theme wins design awards. It is the wrong signal for a generative-AI engineering application. Source: [Awwwards on Arc’s Portfolio](https://x.com/awwwards/status/2126965649230438524).

## Applied here

- Selected work comes before the about essay.
- The flagship project spans the row. The other two sit beside each other. One filter still shows a single full-width study.
- Each outcome is set as a short serif result line. Only Auto Apply AI links to source, because the other two are private.
- Years, the coding result, and the award sit in one metric strip. Skills sit in a shared-border grid.
- The existing dark field, mint accent, serif headlines, résumé link, and contact form stay.

## Left out

Video backgrounds, particle fields, custom cursors, horizontal scroll, light/dark chrome, testimonials, and a 3D scene. They either fight the résumé-only content rule or hide the work.

## Checked 5 December 2026

Colorlib’s developer-portfolio article is still the 29 September 2026 piece, and it was the current page on 5 December. It still asks for the work before the biography, a short explanation, a link to the product or the code, a résumé, and contact. Its 4 December 2026 roundup of portfolio sites says a developer page has to prove that code shipped: live links, the stack on each project, and a readable work history, ahead of animation. Sources: [21 Best Developer & Software Engineer Portfolios (2026)](https://colorlib.com/wp/developer-portfolios/) and [28 Best Portfolio Website Examples 2026](https://colorlib.com/wp/best-portfolio-websites/).

Weekday’s recruiter guide, last updated 12 November 2026 and still current on 5 December, says the first ten seconds need the role, a few tools, the city, and what the person wants next. The first project should show one result. A case study should name the problem, the stack, one hard decision, and the result. Source: [Developer Portfolio Guide 2026](https://www.weekday.works/post/developer-portfolio).

The hero states the city and the stack: “Islamabad · LangGraph, RAG, and evaluation.” It does not say he is looking. The November 2026 résumé lists AI Engineer at Nobility RCM as the current role and does not say he is open to another one. Each card leads with its result. Each case study has a Decision block taken from sentences that were already on the page. MedCodex still includes the exact line “Provider-agnostic routing, PHI masking, structured outputs, and audit trails.”

Still left out: public demos and screenshots for MedCodex and Prism, because that work is private; a “what I’d do next” line, because the résumé does not state one; a theme switch, video, particles, and WebGL.

## Second pass

AGY CLI (`agy --mode plan`, sandbox, no edits) and a review of the same page settled the next layout pass:

- An open case study must not stretch the card beside it. Outcomes read as callouts. The flagship card keeps a mint hairline.
- Each case study is four recessed blocks in a two-by-two grid on a wide screen and a stack on a narrow one. The headings stay “The problem”, “The decision”, “What I built”, and “Reliability & human review”.
- The portrait stays circular. The source photo has black corners, and a square frame would show them.
- Surface tokens, principle tiles, recognition cards, mono dates, and a mint date on the current role. Skill groups are numbered. The contact form sits in a card, with a Copy email control whose own label becomes “Copied”. There is still one status message.
- The filter labels stay All work, Healthcare, Finance, and Automation, in a compact tray. The sticky header was not shortened.
