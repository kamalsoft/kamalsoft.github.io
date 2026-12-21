# 14 Indigo Aurora brand guidelines (as implemented)

## Objective
Apply the Indigo Aurora direction in `DESIGN_SYSTEM.md`: deep indigo base, violet accent, restrained aurora gradients, dark by default, light optional.

## Files inspected
`DESIGN_SYSTEM.md`, `CLAUDE.md`, `docs/redesign/` 01 to 13, `styles.css`, `app.js`, `index.html`.

## Files changed
None in this document.

## Decisions (as implemented)
- **Dark default, light optional.** Follows the brief and sections 1 and 8 of the spec. Section 12 of the spec says light; this conflicts and is listed for confirmation in 20.
- **Accents.** Primary `#8B78F6` (dark) and `#7058D8` (light) for button fills, focus ring and progress bar. Link and small accent text uses `#A99AFF` (dark) and `#604BC4` (light), because the primary is too low-contrast for small text.
- **Aurora.** The 135-degree gradient is used only on the top progress bar. The radial glow is used only behind the hero. No gradients on cards, body text or controls.
- **Surfaces.** Cards and header dropdown use the surface tokens. The dropdown uses the elevated surface token.
- **Tags and chips** use a faint primary tint (`--color-primary-soft`) with the secondary text colour.
- **Typography.** Courier Prime and Newsreader kept. No new font loads.
- **Radius.** 10px for buttons and inputs; 12px for cards.
- **Shadows.** One card shadow token per theme (`--shadow-card`).

## Corrections to the first version of this document
- The teal colour (`--color-secondary`) is defined in both themes but **not used by any rule**. The earlier statement that it was used decoratively was wrong.
- The light muted text token (`--color-text-muted`, 4.30:1 on the page background) is used **only for borders** (button, toggle and input outlines). Text uses the secondary colour (`--muted` alias), which passes.

## Validation
See 18 for contrast results and 15 for the token audit.

## Outstanding
- Spec section 12 says light is the default. Dark was applied. Needs your confirmation.
- The spec's form rules (labels, error states) apply to one search field on the Projects list only. It has a visible label.

## Rollback
See 20. Pre-rebrand copies: `docs/redesign/snapshots/pre-rebrand/`.

## Addendum: default theme changed to light
On your instruction, light is now the default. The earlier dark default (sections above) is superseded. Changed: `index.html` (`<html data-theme="light">`, head script fallback `light`, toggle labels start at "Switch to dark theme"), `app.js` (comment only), `styles.css` (comment only), `CLAUDE.md` (visual-design line). A saved `dark` choice is still applied before first paint. Verified in headless Chrome: nothing saved loads light; a saved `dark` loads dark; the toggle switches both ways and saves the choice. Screenshot: `/private/tmp/claude-501/s/236330946347/scratchpad/default-light-shot.png`.
Not changed: `DESIGN_SYSTEM.md` (your file). It still says dark is the default in sections 1 and 8, and light is the default in section 12. Update it if you want the spec to match.
