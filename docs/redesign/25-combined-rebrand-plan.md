# 25 Combined rebrand plan (proposal, for review)

**Status: proposal only. No site files changed. Nothing to be built until the decisions below are answered.**

Sources compared: the Gemini "Layered Screen Layout" prompt and the ChatGPT "Layered Portfolio Rebrand" master prompt, checked against the current repository (`main` at `eb939b7b`) and the approvals already on record.

## 1. Where the two prompts agree (adopt)
- Light is the default on first visit; dark is optional and persisted. Already in place.
- Layered structure: single-row top bar, split hero, curated experience, products with case-study depth, writing and projects, credentials, footer.
- Extended rectangular grid background. **Conflict:** you removed the background on review. Excluded unless you ask again.
- Experience: flagship roles first, full history behind an expand control.
- Writing: three curated LinkedIn articles, dev.to separate, LinkedIn archive expandable. Already done and approved.
- `resonique-server` not a separate card. Already done.
- No fabricated metrics, achievements, proficiency scores or reading times.
- Keyboard focus, reduced motion, WCAG 2.2 AA, responsive checks, no broken anchors.
- Remove loading flashes on first paint, and keep the live data loaders.

## 2. Where they conflict with each other or with approvals on record

| Topic | Gemini | ChatGPT | On record | Recommendation |
|---|---|---|---|---|
| Hero title | "Principal Forward Deployed Engineer" as primary title | Keep approved titles | You approved **Principal Systems Engineer** in the hero | Keep the approved title. Gemini's wording would change a title. |
| Hero statement | New sentence, "A Principal Forward Deployed Engineer by profession…" | "Engineering complex systems. Building intelligent solutions." as a design direction | You approved the current hero sentence. The Gemini sentence is already the About opening, so it would duplicate it. | Keep the current hero sentence. Use the ChatGPT line only as a tagline if you want one. |
| Palette | Keep dark/editorial | New navy/blue tokens (`#173B67`, `#2878C8`) | `DESIGN_SYSTEM.md` (Indigo Aurora) is authoritative | Keep Indigo Aurora. A new palette replaces the spec. |
| Fonts | Not specified | Space Grotesk, Inter, JetBrains Mono | You approved Courier Prime and Newsreader; no new font services | Keep the current fonts. |
| Header | 5 links + CTA; no dropdowns | Keep destinations; grouping allowed | Every destination must stay reachable | Single row, with the drawer holding the rest. Confirm the 5 links. |
| Hero buttons | "Inspect Case Studies", "Contact" | Primary and secondary CTAs | Current: See the work, AI Skills, Writing, Contact | Your choice of labels. |
| Experience | 4 flagship roles with Context, Architecture, Impact; "/experience" page | Expandable timeline | 11 roles, 6 visible | No new route (routing changes need approval). Use an expand control on the page. |
| Impact / Outcomes | "Impact" field | "Documented outcomes" only | Source has no outcome figures | Show only outcomes stated in the existing descriptions. Otherwise leave the field out. |
| Case studies (Resonique, Cloud Compass) | Feature | Problem, solution, architecture, decisions, security, verified results | Source gives one description each | Draft from each repository's README; you approve each text before it ships. |
| AI skill labels | "Practice & Labs" footnote | "Agent Workflows & Automation", "GitHub Skills & Learning" | You approved "AI Skills & Experiments", "Writing & Publications", "Technology & Engineering Practices" | Keep your approved headings. Add the exercise group as "GitHub Skills & Learning" only if you agree. |
| Certifications | Highlight Databricks GenAI, CSPO; collapse SFC and Six Sigma | Separate professional, course, academy | Preserve issuer and date | You classify each item (see §4). |
| Loading placeholders | Static seed data at build time | Loading, error and empty states | Do not replace real data with sample data | Put the last real snapshot into the HTML (see §3). |
| Build / framework | "Production build" | "Production build succeeds", Node-style docs | Do not introduce a framework; static site on GitHub Pages | No bundler. "Build" means static validation. |
| Docs location | — | `docs/rebrand/` (12 files) | `docs/redesign/` already holds 01–24 | One documentation tree: `docs/redesign/`. |
| SEO | Title and tags | JSON-LD (Person, WebSite, Article), sitemap, robots.txt | None of these exist today | Add canonical, Open Graph and Person and WebSite JSON-LD. Sitemap and robots need your approval (deployment config). |
| Footer | Dedupe links | Dedupe links | Social links appear 5 to 6 times | Keep the footer's links; remove the repeats in the hero and contact block. |

## 3. Zero-spinner first paint (proposed approach)
- Current: `Loading projects…` and `Loading articles…` are in the static HTML, so the first paint shows them.
- Proposed: a small static snapshot of the current project and article data written into the HTML, then replaced by the live loader when it finishes. This keeps the live data loader and shows real data on first paint.
- Needs approval: the snapshot has to be regenerated. The repository already has a daily workflow that refreshes `projects.json`. The same workflow can refresh a static snapshot of articles. This changes the workflow, so it needs your go-ahead.

## 4. Certification classification (needs you)
Current items and how they could be grouped. Please confirm each:
- Professional certifications: Certified ScrumMaster (2017), Certified Scrum Product Owner (2020).
- Course completions / academy: Databricks Generative AI (2025), Scrum Fundamentals Certified (2022), Six Sigma Yellow Belt (2022), AI and Career Empowerment, University of Maryland (2026), Generative AI Fundamentals (Databricks Academy, no date).
Note: I have not called any of these a "professional certification" unless you confirm.

## 5. Proposed phases (after your approval)
Each phase: plan, change, test, record in `docs/redesign/`, then stop for review.
1. Hero and header: single row, approved title and sentence, two to four CTAs. Restore the header destinations in the drawer.
2. Experience: flagship four with approved outcomes; expand control for the rest.
3. Products and AI skills: case-study layout drafted from READMEs, approved text only; new labels as approved.
4. Loaders: static snapshot in the HTML; loading, error and empty states; verified in a browser.
5. Certifications, stack, contact, footer: grouping and dedupe.
6. SEO: canonical, Open Graph, Person and WebSite JSON-LD. Sitemap and robots.txt only with approval.
7. Test: seven widths in both themes, keyboard and reduced motion, Lighthouse, link check, console, security scan (third-party hosts and tracking). Results recorded.

## 6. Decisions I need from you
1. Hero title: keep "Principal Systems Engineer" (recommended), or change it?
2. Hero sentence: keep the current one (recommended)?
3. Palette: keep Indigo Aurora (recommended), or move to the navy/blue palette?
4. Fonts: keep Courier Prime and Newsreader (recommended)?
5. Header: the 5 links (Work, Products, AI Skills, Writing, Contact) with the rest in the drawer?
6. Experience: which four flagship roles? Suggested: PaycenterHub, DRM, Quick-e-Quote, and one of Compu Credit or RISE.
7. Case studies: may I draft them from the repository READMEs for your review?
8. Certifications: your classification in §4.
9. Loaders: static snapshot with a daily refresh (recommended), or live-only?
10. SEO: add JSON-LD and canonical now? Sitemap and robots.txt: yes or no?
11. Background: stay removed (recommended), or re-add?
12. Documentation: continue in `docs/redesign/` (recommended)?

Nothing will be committed or pushed without your explicit approval.
