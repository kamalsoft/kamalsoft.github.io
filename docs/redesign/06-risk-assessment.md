# 06 Risk assessment

Classification follows CLAUDE.md section 20. No high-risk change is in the proposal. If one becomes necessary, work stops for your approval.

## Files expected to change

| File | Planned change | Risk |
|---|---|---|
| `styles.css` | Tokens, card styles, grid, hero sizing, mobile fixes | Low to medium |
| `index.html` | Section markup for cards and collapsed lists, nav grouping, stray `</main>` | Medium |
| `app.js` | Only if the collapsed list needs script; otherwise unchanged | Low |
| `docs/redesign/*` | Documentation only | None |

Not expected to change: `projects.json`, `scripts/update-projects.js`, `.github/workflows/update-projects.yml`, `kamalesh-photo.jpeg`, favicon files.

## Components

- Created: card and grid styles, collapsed-list markup (no new script component).
- Updated: header and drawer markup, hero markup, experience and writing list markup.
- Dependencies: none added. Fonts stay as they are unless you approve a change.

## Risk table

| # | Change | Level | Why | Protection |
|---|---|---|---|---|
| 1 | Colour tokens, borders, shadows, radius | Low | CSS only | Before and after screenshots |
| 2 | Typography and spacing | Low | CSS only | Overflow check at all widths |
| 3 | Hero height and button wrap | Low | CSS only | Mobile check at 320 to 430px |
| 4 | Card grid for products, skills, experience | Medium | Markup restructure | Text diff against inventory |
| 5 | Collapsed lists (experience, LinkedIn) | Medium | Content visibility changes | Content stays in DOM; check with JavaScript off |
| 6 | Header and drawer grouping | Medium | Nav presentation, mobile menu state | Test drawer open, close, Escape and link clicks |
| 7 | Sticky header | Medium | Can cover anchor targets | Check `scroll-margin` on every section |
| 8 | Reveal and hover animation | Medium | Can hide content if JS fails | Reduced-motion check; content visible with JS off |
| 9 | Remove stray `</main>` | Low | Markup correction | Validate HTML |
| 10 | Delete `index.html-E` | Low | Untracked file, not part of site | Confirm with you first |

## Protected functionality

- **Repository loader.** `projects.json` format, `#grid`, `#q`, `#lang`, `#grid-more`, `#status` IDs, hidden-repo list, highlights and live-site map. Any change to these is high risk and is not in scope.
- **Writing loader.** `#articles` and `#articles-status`, dev.to API call and date formatting.
- **Automation.** The GitHub Actions workflow that commits `projects.json` daily must not be edited.
- **Menu.** `#menu`, `#menu-btn`, and the Escape and backdrop behaviour.
- **Theme.** The `theme` key in `localStorage` and the `data-theme` attribute.
- **Anchors.** Every section ID in `02-content-preservation-inventory.md`.
- **External links.** `target="_blank"` and `rel="noopener"` on every external link.

## Data integrity

- No database, API or data-format changes are planned.
- Content text is not edited. The redesign changes presentation only.
- Any text difference found by the content diff is reported, not corrected silently.

## SEO risk

- Title, meta description, Open Graph tags and canonical data are not changed.
- Collapsed lists keep their text in the DOM, so indexing is not reduced.
- Adding a canonical link and JSON-LD is not in scope unless you approve it as a separate change.

## Overall

No high-risk changes. The main risks are medium: markup restructure for cards and collapsed lists, the sticky header covering anchors, and the drawer state. Each has a named check in the testing plan.
