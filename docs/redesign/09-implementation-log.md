# 09 Implementation log

Base: commit `498ab105`. Changes are in the working tree and not committed.

## Changes

| # | Approved item | Change | Files |
|---|---|---|---|
| 1 | Stray `</main>` | Added the matching `<main id="main">` opener before the hero. This also gives the skip link (`href="#main"`) a target, which it did not have before. | `index.html` |
| 2 | `index.html-E` | Verified before removing. It was an old snapshot of `index.html`, created by a macOS `sed -i -E` call that treated `-E` as the backup-file suffix. Nothing in the repo referenced it, and it was out of date (33 lines differed). Deleted. | `index.html-E` (deleted) |
| 3 | Mobile hero overflow | Investigated. The overflow did not reproduce at true 375px width (see `10-testing-report.md`). The earlier screenshots were 500px wide, because headless Chrome will not render narrower. No fix was needed; the three CSS rules I first added were removed. | None |
| 4 | Header navigation | Grouped the nav: Work, Projects, Engineering (AI skills, Experience, Stack), Insights (Writing, Certifications), About, Contact. Stack is now in the header nav. | `index.html`, `styles.css` |
| 5 | Experience | First six entries visible, last five in a `<details>` labelled "Show 5 more". All 11 stay in the page. | `index.html`, `styles.css` |
| 6 | LinkedIn | Five posts visible, the rest in a `<details>` labelled "View all 15". Both group headings are kept. | `index.html`, `styles.css` |
| 7 | Card layout | Products, AI skills, experience and certifications use the card grid. Text unchanged. | `index.html`, `styles.css` |
| 8 | Fonts, palette, certification issuers | Unchanged, as approved. | None |

## Files modified

- `index.html`: markup for items 1, 4, 5, 6, 7.
- `styles.css`: appended one block ("Redesign (approved 2026)") with the card, collapse and nav-group rules. Nothing existing was edited, apart from the removed no-op rules, which were added and removed within this session.
- `index.html-E`: deleted.
- `docs/redesign/*.md`: documentation only.

## Files not modified

`app.js`, `projects.json`, `scripts/update-projects.js`, `.github/workflows/update-projects.yml`, images, favicons.

## Dependencies

None added or changed.
