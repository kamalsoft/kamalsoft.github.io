# 05 Redesign proposal

This is a proposal for approval. Nothing here has been applied to the site.

## Design direction

Keep the editorial character, make the page quicker to scan, and fix the mobile problems. Concretely:

- Smaller, calmer hero that gives the name, one line, and three buttons above the fold on all screens.
- Proof points in visual cards, one row per section, with the existing text kept in full.
- Long lists collapsed behind "Show all" buttons (native `<details>` or the existing show-more pattern), so nothing is removed.
- Fixed header with five grouped destinations and the mobile drawer.

Open decisions on palette and fonts are in the last section.

## Section mapping

Every original section is kept. Order follows the CLAUDE.md recommended order where it applies.

| # | Proposed section | Maps to existing section | Change |
|---|---|---|---|
| 1 | Header | `header.site-header`, drawer | Sticky, grouped nav, same destinations |
| 2 | Hero | `#top` hero | Shorter, buttons wrap, no overflow |
| 3 | Intro and focus | `#intro` | Focus list as four cards |
| 4 | Expertise (What I do) | `#what-i-do` | Four cards, text unchanged |
| 5 | Featured products | `#work` | Two large product cards |
| 6 | Open-source | `#projects` | Loader kept, card grid, show more kept |
| 7 | AI skills | `#skills` | Four cards, text unchanged |
| 8 | Experience | `#experience` | Grid of 11 cards; first six visible, rest behind "Show all" |
| 9 | Writing | `#writing` | dev.to list visible; LinkedIn list behind "View all" |
| 10 | Certifications | `#certifications` | Compact grid, issuer names kept |
| 11 | Stack | `#stack` | Four categorised groups, unchanged chips |
| 12 | About | `#about` | Photo, summary, facts |
| 13 | Contact | `#contact` | Email button, social links |
| 14 | Footer | `footer.site-footer` | Unchanged apart from styling |

Every existing anchor (`#top`, `#intro`, `#about`, `#work`, `#projects`, `#skills`, `#writing`, `#certifications`, `#stack`, `#contact`, `#experience`, `#what-i-do`) stays in place.

## Navigation

Five visible destinations in the header, grouped as CLAUDE.md suggests:

- Work: Work (Products), Projects
- Engineering: AI skills, Experience, Stack
- Insights: Writing, Certifications
- About
- Contact

The drawer shows the same destinations plus socials. Every destination stays reachable from both.

## Design tokens

Set in the existing CSS variables, so the rest of the stylesheet picks them up.

- Card radius: 12px. Rule colour and surface colour from the current theme.
- Spacing: the existing scale, with section padding set to one value for each breakpoint.
- Hero: `min-height` set to the visible viewport minus the header, with a maximum height so tall windows do not inflate it.

## Components

Built as CSS classes on the existing markup, not new JavaScript components, so `app.js` is changed only where needed.

- `.card` for capability, product, skill and experience items.
- `.card-grid` for the responsive grid (1 column on mobile, 2 on tablet, 3 on desktop).
- `.collapse` for "Show all" lists, using `<details>` where possible. Content stays in the DOM, so search engines and screen readers still see it.

## Mobile

- Hero buttons wrap onto two rows.
- Header shows the wordmark and menu button only.
- Cards stack one per row.
- Tap targets at least 44px.

## Animation

Keep the existing reveal and typewriter. Add only a subtle hover lift on cards and a fade on the hero background. All motion is disabled under `prefers-reduced-motion`.

## Accessibility

- Contrast checked against WCAG 2.2 AA for each colour pair before implementation.
- Focus rings kept visible.
- Heading order kept: one `h1`, `h2` per section, `h3` for items.

## Decisions for you

1. **Palette.** Keep the current light default with cobalt, or switch to the dark-first navy palette in CLAUDE.md?
2. **Fonts.** Keep Courier Prime and Newsreader (recommended, no new dependencies), or switch to Space Grotesk, Inter and JetBrains Mono as CLAUDE.md suggests?
3. **Experience.** Show six cards and collapse five, or show all 11?
4. **LinkedIn list.** Collapse behind "View all 15", or show the first five?
5. **Certification issuers.** Keep the issuer names (recommended, since CLAUDE.md forbids removing content), or drop them as in the earlier draft brief?
6. **Stack in navigation.** Keep Stack in the Engineering group, or only in the drawer as now?
7. **Stray `</main>` and `index.html-E`.** Fix both as part of the redesign, or leave them?
8. **Mobile overflow.** Approve the hero fix as a bug fix.

## Testing plan

- Build: none needed, static site. Check that the page loads with no console errors.
- Viewports: 320, 375, 430, 768, 1024, 1440 and 1920 wide, with screenshots before and after.
- Links: every link in `02-content-preservation-inventory.md` is compared with the redesigned page.
- Loaders: `projects.json`, the GitHub API fallback and the dev.to list, each checked with the network blocked, to confirm the loading and error messages.
- Keyboard: tab order, drawer open and close, Escape, focus visible.
- Reduced motion: emulated, to confirm the typewriter and reveals are off.
- Lighthouse: run for Performance, Accessibility, Best Practices and SEO, before and after. Targets from CLAUDE.md: 90, 95, 95, 95.
- Content diff: generated inventory compared before and after, with any difference reported, not corrected silently.

## Implementation roadmap

1. Approve the decisions above.
2. Tokens and global styles (`styles.css`). Low risk.
3. Hero and header, including the mobile fix. Medium risk.
4. Cards and grids for products, skills and experience. Medium risk.
5. Collapsed lists (experience, LinkedIn). Medium risk.
6. Certifications, stack, About, contact, footer. Low risk.
7. Responsive pass, accessibility pass, Lighthouse.
8. Documentation 07 to 13, then commit only when you say so.
