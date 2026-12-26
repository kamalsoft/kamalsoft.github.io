---
name: design-tokens
description: Manage the kamalesh.dev design tokens (colours, glass surfaces, fonts) in app/theme.js. Use when changing a colour, adding a token, adding or swapping a font, or checking that components use tokens instead of hardcoded values.
---

# Design tokens — kamalesh.dev

## Where tokens live

- `app/theme.js` is the only token source.
  - `LIGHT` and `DARK`: colour tokens. Every token must exist in both objects.
  - `glassStyle(c)`: the translucent surface used by the header, menu and theme switch.
  - `font`: the font names components use. Only `font.displayBold` (headings) and `font.sans` (body) are used today.
  - `FONT_FILES`: maps each font name to its self-hosted `.woff2` file in `app/assets/fonts/`.
- The current palette is the Editorial Paper set from `docs/redesign/designbreakdown-skin-preview.html`. Light is the default.
- The visitor's choice is stored under `localStorage` key `theme`. Nothing else is stored.

## Rules

1. Components read colours from `useStyles(makeStyles)` (`c.text`, `c.surface`, …) or `useTheme().colors`. Never hardcode a colour in a component.
2. A new token is added to both `LIGHT` and `DARK`, with the same key name.
3. Keep existing token names. Rename only if every use is updated in the same change.
4. Add a font only with owner approval (CLAUDE.md). Self-host it: Latin subset woff2 in `app/assets/fonts/`, registered in `FONT_FILES`. No runtime font service (the CSP has `font-src 'self'`).
5. Keep `font.displayBold` and `font.sans` as the names components use, so text styles can change without editing components.

## Workflow

1. Read `app/theme.js` and search for the token you need: `grep -rn "c\.<name>" app/components app/app`.
2. Change the value in `LIGHT` and `DARK` (or add the key to both).
3. Check for hardcoded colours left behind:

   ```
   grep -rn "#[0-9A-Fa-f]\{3,6\}\b\|rgba\?(" app/components app/app app/layout.js --include=*.js
   ```

   Expected output: none. Fix any match by using a token. `theme.js` is the only place that may contain colour literals.
4. Build: `cd app && npm run build:web`.
5. Run the checks in the working notes for the redesign (content, CSP and UI suite). Each token change is visible on the dev server at `localhost:8081`, so check light and dark.
6. Record the change in `docs/redesign/09-implementation-log.md`.

## Known exceptions

- `Shell.js`: the switch's selected-option shadow (`0 1px 2px rgba(0,0,0,0.08)`) and the menu scrim (`rgba(0,0,0,0.4)`). Both are neutral. Move them into tokens if the palette changes.
