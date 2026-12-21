# 24 Light default and geometric grid-dot background

## Objective
1. Light theme as the default for first-time visitors, with a clean off-white base; dark stays optional and an explicit choice is remembered.
2. A reusable geometric background: subtle dot matrix with extended 96 x 24 cells, applied selectively (hero, products, footer).

## Files inspected
`index.html` (theme script, hero, products section, footer), `styles.css` (token blocks, `.hero`, `.site-footer`), `app.js` (theme block).

## Files changed
- `index.html`: `.geo-grid` class added to the hero (`section.hero`), the products section (`#work`) and the footer. Theme script and `data-theme="light"` default unchanged from the previous round.
- `styles.css`:
  - Two new tokens in each theme block: `--color-grid-dot` and `--color-grid-line`. Dark: `#2B2B52`, `#1F1F40`. Light: `#C9C4E3`, `#E8E5F3`.
  - New utility `.geo-grid` at the end of the file. A single `::before` pseudo-element draws the pattern with three gradients: radial dots on a 24px square grid, vertical lines every 96px, and horizontal lines every 24px. The 96 x 24 cells are the extended boxes. Below 720px the spacing becomes 20px and 80px.
  - Pattern sits at `z-index: -1` inside an isolated stacking context, so content paints above it. `pointer-events: none` keeps it from taking clicks.
- `app.js`: no change this round.
- Snapshot before this round: `docs/redesign/snapshots/pre-geo/`.

## Decisions
- **Light default**: already in place from the previous round. Re-checked: the page starts with `data-theme="light"` and the startup script only overrides it when a saved choice exists.
- **No flash**: the startup script is inline in `<head>` and runs before the stylesheet, so the theme attribute is set before first paint. This is verified statically (order in the file), not by measuring paint timing in a browser.
- **No image assets, no JavaScript animation.** Pure CSS gradients.
- **Reduced motion**: the pattern is static, so there is no motion to disable. The existing reduced-motion rules are unchanged.
- **Selective use**: hero, products and footer only. Not behind long paragraphs or dense content.
- **Section transition areas**: not applied. The hero edge already meets the next section; a separate transition band would add markup and was not needed for the acceptance criteria. Flag if you want one.
- **Decorative contrast**: the grid is deliberately low contrast (1.15 to 1.56 against the background), so it does not compete with content. No text or control depends on it. The worst case, secondary text sitting on a dot, is 4.82:1 in light, which still passes AA.

## Validation

| Check | Result |
|---|---|
| Light default, first visit (no saved choice) | Verified in an earlier round; unchanged |
| Saved dark choice applied on load | Verified earlier; unchanged |
| Dot grid visible and unobtrusive, light, desktop (hero and Products) | Viewed. Correct |
| Dot grid, dark, desktop (hero and footer) | Viewed. Correct, with the saved dark choice set before load |
| Dark, mobile 375 hero | Viewed. Correct |
| Light, mobile 375 hero | Viewed. Correct |
| Overflow at 320, 375, 430, 768, 1024, 1440, 1920, light and dark | PASS. Scroll width equals viewport at every width |
| Lighthouse desktop | PASS. Performance 100, Accessibility 100, Best Practices 100, SEO 100. LCP 0.5 s, CLS 0 |
| Lighthouse mobile | PASS. Performance 99, Accessibility 100, Best Practices 100, SEO 100. LCP 1.8 s, CLS 0.008 |
| Structure of `styles.css` (braces) and `index.html` parse | PASS (252/252; HTML parses) |

## Not performed
- Browser measurement of first paint timing under throttling (the flash check is static).
- Products section (`#work`): light desktop viewed. Dark desktop and mobile products captures were not made.
- Contrast re-run of all component pairs: no text colour tokens changed this round. Earlier results in doc 18 still apply.
- Keyboard and screen-reader tests (unchanged from doc 18).

## Outstanding
- Confirm the grid density is right for you; it can be lightened with `--color-grid-line` in one place per theme.
- Decide whether a transition band is wanted between sections.

## Rollback
Restore `index.html`, `styles.css` and `app.js` from `docs/redesign/snapshots/pre-geo/`. This removes the grid class and tokens together.

## Revision: page-wide, smaller dots, wider cells
Requested: smaller dots, wider boxes, and the pattern across all pages.
- `index.html`: `.geo-grid` moved from the hero, Products and footer to `<body>`, so the pattern covers the whole page.
- `styles.css`:
  - Dots: 0.75px radius on a 16px grid (was 1px on 24px).
  - Cells: 128 x 32 (was 96 x 24). Below 720px: 112 x 28 with 14px dots.
  - Grid colours strengthened slightly: light dot `#BDB7DB` (1.78:1), line `#DEDAEF` (1.27:1); dark dot `#34346A` (1.64:1), line `#262650` (1.31:1).
  - Hero background is now transparent (the glow is kept). Footer background is 88% opaque and the alternate Writing section is 78% opaque, so the pattern shows through them.
- Snapshot before this revision: `docs/redesign/snapshots/pre-page-grid/`.
- Checks: overflow PASS at 320, 375, 430, 768, 1024, 1440, 1920 in both themes. Lighthouse desktop 100/100/100/100 (LCP 0.5 s, CLS 0). Mobile 99/100/100/100 (LCP 1.8 s, CLS 0.008). Viewed: light and dark hero at 1440, footer in light. The alternate Writing section in dark was captured with the hero above it; the pattern under its surface was checked only at the lower opacity from the earlier capture, not re-viewed after the final strengthening.

## Revision: grid on every section
- Measured in headless Chrome: the About section (`.section.about`) painted an opaque surface over the grid. It is now 78% opaque, like the alternate sections. After the change, no section in light or dark paints an opaque background over the grid (apart from the progress bar and the hero glow, which are intended).
- Cells widened from 128 x 32 to 200 x 32 (160 px wide on phones), and the grid lines strengthened slightly again: light line `#D5D0E8`, dark line `#2E2E5C`.
- Viewed: Products (light), Stack and footer (dark), each showing the grid across the section.
- Not re-run this round: the seven-width overflow check and Lighthouse. The change touches only background values, but they should be re-run before any commit.
- Snapshot before this revision: `docs/redesign/snapshots/pre-bg-fix/`.

## Removal: geometric background taken out (on your review)
Removed the `geo-grid` class from `<body>`, the `.geo-grid` rules, and the `--color-grid-dot` / `--color-grid-line` tokens in both themes. Restored the solid backgrounds that the grid had made translucent: hero (`var(--glow), var(--hero)`), footer (`var(--dark)`), the alternate Writing section and About (`var(--surface)`).
Checked: no grid references remain in `index.html`, `styles.css` or `app.js`; the hero renders as before (light, desktop). The intro removal and the other changes from the content round are kept.
Snapshot before this removal: `docs/redesign/snapshots/pre-bg-removal/`.
