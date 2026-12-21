# 21 Live website review: findings (no source changes)

## Scope and status
Review of https://kamalesh.dev/ against the local repository. **Findings only. No source files were changed. Nothing committed or pushed.** Implementation waits for approval of the items in "Decisions needed".

## Method and what was checked
- Live `index.html` and `styles.css` were fetched and compared with `origin/main`. Live `index.html` is identical to `origin/main`. Live `styles.css` matches the local file. So the deployed site is the pushed version of the rebrand.
- Section text, headings and links were extracted from the live HTML.
- The live page was loaded in headless Chrome over the network: project and article data were checked, and console output was read.

## Data loading (live, actual browser)
| Check | Result |
|---|---|
| Projects loader | PASS. "Showing 10 of 50 projects." (repos from GitHub API; `projects.json` shows 54 entries, 4 hidden by `HIDDEN`) |
| Articles loader (dev.to) | PASS. 5 dev.to article links render; status line cleared |
| Console | PASS for the site. Only macOS display-driver messages (`CVDisplayLinkCreateWithCGDisplay`) appeared, from the browser, not the page |

## 1. Existing strengths
- Clear top-level order: hero, intro, About, Experience, services, Products, open-source projects, AI skills, Writing, certifications, Stack, contact.
- Products are shown early: Resonique and Cloud Compass sit in "Recent work" directly after the hero, with live and repo links.
- Experience is collapsed to six entries with a "Show 5 more" control. All 11 remain in the page.
- Writing is collapsed to five LinkedIn posts with "View all 15". Live dev.to articles load underneath.
- Skip link, one `h1`, labelled landmarks, drawer and header nav are all present.
- Contrast passes in both themes (see doc 18).

## 2. Hero: repeated messaging
- **The same sentence appears twice in the first screen.** The hero paragraph and the "intro" band below it both begin "I embed at the intersection of enterprise reality and applied AI, turning ambiguous operational problems into…". The two versions differ at the end.
- **The role is stated three ways near the top:** the hero role line, the intro's four capability items ("Forward Deployed Engineering", "Enterprise Modernization", "Applied & Local-First AI", "Edge Systems") and the About opening.
- **Four social links are repeated** in the header, the hero, the drawer, the contact list and the footer. GitHub and dev.to each appear 5 to 6 times, YouTube 5 times.
- The hero buttons ("See the work", "AI Skills", "Writing", "Contact") and the intro's "Contact" link point to the same places as the header and drawer.

## 3. Professional title consistency
The titles differ across sections:

| Where | Title text |
|---|---|
| Hero role line | "Forward Deployed Engineer · Principal Systems Engineer · Open-Source AI Builder" |
| About, first paragraph | "A Principal Forward Deployed Engineer by profession" |
| About, body | "As a Senior Technology Analyst and Lead Systems Engineer" |
| Experience, PaycenterHub | "Senior Analyst" (as you requested) |
| Experience, DRM and Quick-e-Quote | "Project Lead" |

"Principal Systems Engineer" (hero) and "Lead Systems Engineer" (About body) are different titles. "Senior Technology Analyst" (About) is not the title shown in Experience ("Senior Analyst"). **These are professional titles. Per the brief, they must not be changed without your confirmation.** See Decisions.

## 4. Resonique and Cloud Compass
- **Presentation: good.** Both cards are in "Recent work" with a description, two technology tags and links ("Live site" and "Server repo" for Resonique; "Demo site" for Cloud Compass).
- **Inconsistent action labels.** Resonique has a "Live site" and a "Server repo"; Cloud Compass has only "Demo site". The repository link for Cloud Compass is not on the card (none is in the content).
- **Duplicate listing.** `resonique-server` also appears in the Open-source projects grid, so the same product shows twice on the page.
- **Section naming.** The eyebrow says "Products" and the heading "Recent work", while the nav says "Work". The Open-source section eyebrow is "Code". Four labels for one area.

## 5. Original AI skills and learning exercises
- Two original skills (`repo-security-auditor`, `pc-skill`) and two GitHub Skills exercises (`Creating applications with the Copilot CLI`, `Expanding a team with Copilot`) sit in one list with equal weight.
- The two exercises are learning material, not original work. The current list does not separate them.
- The same four repositories also appear in the Open-source projects grid, so the AI skills block duplicates the projects block.

## 6. LinkedIn and dev.to writing
- dev.to is loaded live and is the main writing source. LinkedIn is a static list of 15 posts, split into two groups under subheadings. The first group is visible; the second is hidden under "View all 15". Both groups are presented as equal items in a list.
- The LinkedIn group subheadings are long ("On LinkedIn: governance, security and execution"). They read as labels, not headings.
- Posts link to `lnkd.in` short links. These are existing external links and are not changed.
- The "View all 15" control counts the posts but not the headings above them.
- Two sources, dev.to (live) and LinkedIn (static), are shown in one section without a clear label of which is which, beyond the subheadings.

## 7. Certifications
- Seven entries in a grid. Issuer and date are shown where known. "Generative AI Fundamentals (academy accreditation)" has no date in the content; the other six show one.
- Dates are mixed in style ("Issued Sep 2026", "Issued Oct 2017"). Kept as provided.
- "University of Maryland, Robert H. Smith School of Business (APAC Office)" is the longest issuer line and wraps awkwardly in narrow cards.
- No credential URLs are shown. None exist in the content.

## 8. Technology stack
- Four groups (Enterprise and cloud, AI and inference, Systems and web, Data and edge), shown as flat pills.
- **Mixed categories inside groups:** "Domain-Driven Design" and "Microservices" are practices, not technologies. "Aurus Payment Framework" is a product. "Agentic AI" and "Recursive Language Models" are concepts. They sit alongside tools.
- **Ordering:** groups are not ordered by strength or recency, and the list is not sorted within groups.
- The stack has no visual emphasis on the core stack (.NET, Azure, GCP) versus learning or exploratory tools.

## 9. Footer, repeated links and navigation
- The footer repeats the four social links and the email; the contact section repeats them again.
- Header nav: "Engineering" and "Insights" are `summary` disclosures. Their items are reachable by keyboard (native `details`), but this was not tested by keyboard in a browser.
- Drawer nav: 10 links, duplicating the header and the page sections. The drawer also lists Home and Experience, which the header's main row does not show as separate items.
- Nav labels: "Work", "Projects", "AI skills", "Writing", "Certifications", "About", "Experience", "Stack", "Contact". "Work" and "Projects" point to different sections with similar meanings.

## 10. Accessibility issues
- **Role line:** the typewriter effect updates visible text character by character inside `#role-text`. The caret is `aria-hidden`. There is no `aria-live` region, so screen readers read the final text on load, but partial text is not announced. Not tested with a screen reader.
- **Repeated social links:** five copies of the same link set make tab order long. The header, drawer and footer each duplicate them.
- **Heading structure:** the intro band has no heading; its content is `span`s. The hero `h1` is followed by `section` headings `h2`. Structure is sound, but "intro" contains capability items that are not headed.
- **Dropdowns:** `details` summaries have no `aria-expanded` handling of their own; the browser exposes state natively. Not tested with a screen reader.
- **Contrast:** all button, link, tag and focus pairs pass (doc 18).

## 11. Technical risks
- **Duplicate-data risk:** the Projects grid and the AI skills list both come from the same GitHub data, with `HIGHLIGHT` text added in code. Changing one changes the other. Any change to grouping must not alter `app.js` data mapping.
- **Live data risk:** the projects loader calls the GitHub API, which is rate-limited for unauthenticated requests. Which source served the list was not verified, and the rate-limit case was not tested.
- **Duplicate listing of `resonique-server`:** removing it from the grid would change the loader's output and is out of scope without approval.
- **Dark versus light:** the brief says dark is the default; you asked for light. The live site is light. This review has to follow your latest instruction (light).
- **Theme script order:** the head script must stay before the stylesheet; any reordering of head elements reintroduces a flash.

## 12. Recommended improvements (proposed, not applied)
Each item is presentation-only. No text is rewritten, removed or added as content.

1. **Hero:** keep one intro sentence. Use the longer hero version and remove the duplicate band sentence, or merge the two. Requires approval because it removes one visible text block.
2. **Social links:** keep the header and the footer. Remove the duplicate row in the hero, or move it below the buttons only. Drawer and contact keep their links. Requires approval.
3. **Titles:** keep the title in one place (hero) and align About to match after you confirm the correct title. **Do not change until confirmed.**
4. **Products:** add a visible repository link to Cloud Compass only if a URL exists (none in the content, so no change). Standardise button labels. Hide `resonique-server` from the open-source grid only if you approve a loader filter change (`HIDDEN`). This changes app data flow and needs approval.
5. **AI skills:** group visually into "Original skills" and "GitHub Skills exercises" using existing text. The group labels are new UI text and need approval.
6. **Writing:** show dev.to and LinkedIn as two labelled blocks. Label text is new UI text and needs approval.
7. **Certifications:** keep the grid; allow issuer names to wrap with a minimum card width.
8. **Stack:** split practices and concepts into a separate "Practices" note. The group label is new UI text and needs approval. Keep all items.
9. **Navigation:** keep the sections; add `aria-expanded` state only if the browser does not provide it (it does for `details`).
10. **Role line:** keep typewriter; add a visually hidden full-text copy for screen readers. Requires approval (added element).

## Decisions needed before implementation
1. **Titles:** which title is correct for the hero and About: "Principal Systems Engineer" or "Lead Systems Engineer"? And should About say "Senior Technology Analyst" or "Senior Analyst"? (Professional titles are not changed without your confirmation.)
2. **Duplicate sentence:** keep the hero sentence, the intro sentence, or merge them?
3. **Resonique duplicate:** keep it in the grid, or filter `resonique-server` from the grid (app data change)?
4. **New UI labels:** approve group subheadings for AI skills (Original skills / GitHub Skills exercises), Writing (dev.to / LinkedIn) and Stack (Practices)?
5. **Default theme:** the brief still says dark; you asked for light. Confirm light stays the default (this review assumes light).

## Files likely to change (if approved)
- `index.html` (hero/intro/social rows, AI skills and Writing group labels, Stack groups, role line text for screen readers)
- `styles.css` (certification wrap, group headings, Products button labels)
- `app.js` (only if the Resonique grid filter is approved; otherwise none)
- `docs/redesign/22-*` and `23-*` for the implementation log and results

## Not performed in this review
- Keyboard walkthrough and screen-reader test.
- Before-and-after screenshots: deferred to the implementation stage (desktop and mobile, both themes). The live site was checked as data and markup, not visually reviewed in this step.
- Full link check of 73 links in a browser (presence verified; not clicked).
