# 18 Accessibility validation

## Method
- Contrast: foreground and background pairs for each component state computed from the token values (WCAG relative luminance).
- Lighthouse accessibility audit, dark and light, desktop and mobile, run on the current files (this round).
- Structure and focus: markup and CSS read; focus rule confirmed to exist.

## Contrast: components and interactive states (this round)

| Theme | Pair | Ratio | Need | Result |
|---|---|---|---|---|
| Dark | body text on background | 17.19 | 4.5 | PASS |
| Dark | secondary text on background | 10.38 | 4.5 | PASS |
| Dark | secondary text on surface | 9.13 | 4.5 | PASS |
| Dark | muted label on surface | 5.56 | 4.5 | PASS |
| Dark | link text on background | 7.80 | 4.5 | PASS |
| Dark | primary button label | 5.45 | 4.5 | PASS |
| Dark | primary button label, hover | 7.04 | 4.5 | PASS |
| Dark | nav link (secondary) on header | 10.38 | 4.5 | PASS |
| Dark | dropdown item text on panel | 13.43 | 4.5 | PASS |
| Dark | dropdown item hover (link) on panel | 6.09 | 4.5 | PASS |
| Dark | tag text on primary tint | 8.08 | 4.5 | PASS |
| Dark | badge link text on primary tint | 6.07 | 4.5 | PASS |
| Dark | drawer text on drawer background | 16.36 | 4.5 | PASS |
| Dark | focus ring on background | 9.07 | 3.0 | PASS |
| Dark | focus ring on surface | 7.98 | 3.0 | PASS |
| Dark | button and input border (non-text) | 6.32 | 3.0 | PASS |
| Dark | success / warning / danger text on surface | 8.00 / 9.59 / 6.07 | 4.5 | PASS (not used by content) |
| Light | body text on background | 14.99 | 4.5 | PASS |
| Light | secondary text on background | 7.54 | 4.5 | PASS |
| Light | secondary text on surface | 8.11 | 4.5 | PASS |
| Light | muted label on surface | 4.62 | 4.5 | PASS |
| Light | link text on background | 5.92 | 4.5 | PASS |
| Light | primary button label | 5.15 | 4.5 | PASS |
| Light | primary button label, hover | 6.65 | 4.5 | PASS |
| Light | nav link (secondary) on header | 7.54 | 4.5 | PASS |
| Light | dropdown item text on panel | 16.11 | 4.5 | PASS |
| Light | dropdown item hover (link) on panel | 6.36 | 4.5 | PASS |
| Light | tag text on primary tint | 6.78 | 4.5 | PASS |
| Light | badge link text on primary tint | 5.32 | 4.5 | PASS |
| Light | drawer text on drawer background | 13.92 | 4.5 | PASS |
| Light | focus ring on background | 4.79 | 3.0 | PASS |
| Light | focus ring on surface | 5.15 | 3.0 | PASS |
| Light | button and input border (non-text) | 4.30 | 3.0 | PASS |
| Light | success / warning / danger text on surface | 5.41 / 5.24 / 6.48 | 4.5 | PASS (not used by content) |

Totals: 17 pairs per theme, 34 in all, listed above; 0 failures. Pairs not computed: placeholder text (no placeholder styling; the one input has none); disabled states (none exist on the site).

## Lighthouse accessibility (this round)
Dark desktop 100, dark mobile 100, light desktop 100, light mobile 100. No failing audits in any run.

## Structure and focus
- One `h1`. No skipped heading levels (earlier round).
- Landmarks: skip link to `#main`, `header`, `nav` (main), `nav` (sections), `main#main`, labelled `section`s, `footer`.
- Focus: `:focus-visible` outline uses `--color-focus` (rule confirmed present). Input focus uses the same token.
- Theme toggle: accessible name states the action and changes after each click.
- Reduced motion: the `prefers-reduced-motion` block still covers reveals, caret, drawer, floating button and footer. Card hover transitions are also disabled under it (CSS read; not run with the setting on).

## Not performed
- Keyboard walkthrough in a browser: Tab order through the two header dropdowns, the drawer and collapse controls, and Enter/Space activation. Not observed.
- Screen-reader test (VoiceOver or NVDA). Not performed.
- Reduced-motion in a browser with the OS setting on. Not performed.
- Zoom at 200 percent and text-spacing overrides. Not performed.

## Outstanding
The keyboard, screen-reader, reduced-motion and zoom checks above need a browser session with you or a tool that can drive keyboard input.
