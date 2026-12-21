# 23 Implementation of the approved content and layout decisions

## Objective
Apply the approved decisions: keep the titles, remove the duplicated first-screen sentence, show resonique-server under Resonique rather than as a separate card, use the three approved section labels, separate original AI work from GitHub Skills exercises, feature three curated articles, and group the rest of the LinkedIn posts under "View all articles".

## Scope
Presentation only. No content was rewritten, no professional title or claim changed, no data loader logic changed beyond one entry in the existing hidden-repository list.

## Files inspected
`index.html` (intro, skills, writing, stack sections), `app.js` (`HIDDEN`, project count, dev.to loader, `.statement` script), `styles.css` (`.intro`, `.intro-side`, `.subhead`), `projects.json`, and the pushed version `origin/main` (740b15f3 parent) as the baseline.

## Files changed
- `index.html`
  - Intro: removed the three-line statement that repeated the hero sentence. The four capability items and the Contact link are kept.
  - AI skills: heading "AI skills" changed to "AI Skills & Experiments". The four items are split into two labelled groups: "Original AI skills" (repo-security-auditor, pc-skill) and "GitHub Skills exercises" (the two Copilot exercises). Items and markup unchanged.
  - Writing: heading "Writing" changed to "Writing & Publications". Structure now: Featured (3 cards), On dev.to (live loader), then "View all articles" containing two LinkedIn groups, each collapsed. The summary "View all 15" changed to "View all articles".
  - Stack: heading "Stack" changed to "Technology & Engineering Practices". Groups unchanged.
- `app.js`: one entry, `resonique-server`, added to the existing `HIDDEN` set, with a one-line comment. This is presentation filtering in the render step; the loader and the fetch are unchanged.
- `styles.css`: `.intro-side` moved to the left column on desktop (was column 9); `.subhead` gets 16px space below it (was 0).
- Snapshot of the state before this round: `docs/redesign/snapshots/pre-decisions/`.

## Content preserved (checked against origin/main)
- Links: 73 before, 73 after. None removed, none added.
- Anchor IDs: none removed, none added.
- LinkedIn posts: 15 before, 15 after, the same set. Each appears once.
- dev.to, repository and demo links: identical sets.
- Professional titles: unchanged. Hero "Principal Systems Engineer", About "Lead Systems Engineer", Experience "Senior Analyst" and all other titles as before.
- Experience: 11 entries, unchanged.
- Certifications: 7 entries, issuers unchanged.

## Content reorganized
- The three Featured articles, in order: "Governing the Enterprise AI Execution Path", "Memory Management in Agentic AI: A Garbage Collection Paradigm for LLM Architectures", "Why the Future of Agentic Workflows is Local, Open, and Self-Hosted".
- Each of these three is now shown once, in Featured. It is removed from its LinkedIn group, so there is no duplicate.
- The LinkedIn groups now hold 7 and 5 posts (12 in total, plus 3 Featured = 15).

## Selection rationale for the three featured articles
These are judgement calls, based on the titles and the site's positioning. Engagement and popularity were not used, because the brief forbids inventing them.
1. "Governing the Enterprise AI Execution Path": governance and enterprise execution, the core of the Forward Deployed positioning.
2. "Memory Management in Agentic AI: …": the most technical title in the list, and an original framing.
3. "Why the Future of Agentic Workflows is Local, Open, and Self-Hosted": matches the local-first positioning.
Your review can change these three; the change is a one-line move.

## Duplicates
- Removed from presentation: the intro statement (repeats the hero sentence); the three Featured articles from the LinkedIn groups (now shown once).
- resonique-server: no longer a separate card. Its "Server repo" link stays on the Resonique card.
- Not removed: the AI skills block and the Open-source grid still show the same repositories (repo-security-auditor, pc-skill and the two exercises). This was not in the approved decisions, so it is left as is. See Ambiguities.

## Behaviour changes to note
- The project count reads "Showing 10 of 49 projects." (was 50). The count is taken after the existing hidden-repository filter, so the extra exclusion lowers it by one. The 49 is correct for what is displayed.
- The writing sections collapse by default (outer "View all articles" and both inner LinkedIn groups). Keyboard and screen-reader behaviour of the nested groups was not tested in a browser.

## Validation
| Check | Result |
|---|---|
| HTML parses; `app.js` passes `node --check`; `styles.css` braces balance (248/248) | PASS |
| Seven widths (320 to 1920), both themes not re-run this round; default theme light | PASS. Scroll width equals viewport at every width; the only element past the edge is the skip link, which is off-screen by design |
| Projects loader | PASS. "Showing 10 of 49 projects." |
| dev.to loader | PASS. 5 articles render in "On dev.to" |
| Lighthouse desktop | PASS. Performance 100, Accessibility 100, Best Practices 100, SEO 100. LCP 0.5 s, CLS 0 |
| Lighthouse mobile | PASS. Performance 99, Accessibility 100, Best Practices 100, SEO 100. LCP 1.8 s, CLS 0.008 |
| Visual: intro, AI Skills & Experiments, Writing & Publications at 1440 | Viewed. Correct. Intro at 375 captured but not viewed |
| Contrast | Not re-run this round. No colour tokens changed; the new text uses existing subhead and card styles |

## Not performed
- Keyboard and screen-reader testing of the nested "View all articles" groups.
- Before-and-after full-page screenshots.
- Clicking every link.
- Commit or push (not requested).

## Ambiguities for your review
1. The AI skills block and the Open-source grid both show the same repositories. Options: keep both, or remove the duplicates from one block.
2. The Stack section is now titled "Technology & Engineering Practices", but it still lists practices (Domain-Driven Design, Microservices) alongside technologies. Moving them into their own group needs a label you have not approved.
3. The Featured selection (above) is my judgement; please confirm or replace.
4. New labels I added that were not in the approved list: "Original AI skills", "GitHub Skills exercises", "Featured", "On dev.to", and the inner LinkedIn group names are existing text. The approved list did not include the first three; please confirm them.

## Rollback
Copy the three files from `docs/redesign/snapshots/pre-decisions/` (`index.html`, `styles.css`, `app.js`) back to the repository root. The commit `740b15f3` is the last pushed version.

## Addendum: intro focus list removed (on your review)
Removed the intro band's four unlabelled phrases ("Forward Deployed Engineering", "Enterprise Modernization", "Applied & Local-First AI", "Edge Systems") and its duplicate "Contact" button. They no longer appear anywhere on the page. The section element stays, empty, with `id="intro"`, so the hero's Scroll link still has its target; `.intro:empty` gives it no height.
Checked against the snapshot before this change: links 73 to 72 (only the duplicate `#contact` button link removed); no anchor IDs removed; the four phrases and "Contact" were the only visible text removed.
If you want these four capabilities back, they can sit under a labelled heading, for example in the "What I do" section; that needs your wording.
Snapshot before this change: `docs/redesign/snapshots/pre-intro-removal/`.
