# 16 Theme switching implementation

## Objective
Dark by default, light optional, choice remembered in this browser, no flash of the wrong theme, nothing sent anywhere.

## Files changed
- `index.html`: inline script in `<head>` (before the stylesheet) reads `localStorage` key `theme` and sets `data-theme` before the first paint. Dark when nothing is saved or the value is not `light` or `dark`. `<meta name="color-scheme" content="dark light">`.
- `app.js`: theme block only. Treats anything but `light` as dark, ignores the system setting, updates the toggle's accessible name and title after each change. Removed the system-preference variable.
- `styles.css`: `prefers-color-scheme` block removed.

Diff of `app.js` against the last commit is limited to the theme block (checked this round).

## Behaviour change to confirm
A visitor whose system is set to light now sees dark until they choose light. The spec requires this.

## Validation (headless Chrome, this round)

| Test | Result |
|---|---|
| Nothing saved: loads dark | PASS (`bg rgb(16,16,37)`, `data-theme=dark`, label "Switch to light theme") |
| Click the toggle | PASS (switches to light, `bg rgb(247,246,252)`, label "Switch to dark theme", `localStorage` = `light`) |
| Load again with `light` saved | PASS (loads light, label "Switch to dark theme") |

## Not performed
- Flash timing under throttled network. The script is synchronous and runs before the stylesheet, so it cannot be late; this was not measured.
- Keyboard operation of the toggle in a browser. It is a native `<button>`; Enter and Space activate it by specification. Not observed.
- Storage blocked (private modes). The code catches the error; not run.

## Rollback
Restore `app.js`, `index.html` and `styles.css` from `docs/redesign/snapshots/pre-rebrand/`.

## Addendum: header toggle (added after the rebrand)
- A second toggle sits at the right of the header at 720px and wider. It shows a moon icon in dark and a sun icon in light. Phones keep the toggle inside the drawer, because the floating menu button covers the header's right side there.
- Both toggles use the same script, so their labels and state stay in step.
- Checked in headless Chrome: header toggle hidden at 375px and shown at 1440px. A click switches the theme, updates both labels and saves `light`; a second click returns to dark.
- Icon contrast: ink on background 14.99:1 (light) and 17.19:1 (dark), so the icon passes. The button outline is decorative; the control is identified by its icon and accessible name.
- Screenshots: `/private/tmp/claude-501/s/236330946347/scratchpad/header-dark-1440.png` and `header-light-after-click-1440.png`.
- Files: `index.html` (button after the header nav), `styles.css` (appended `.header-theme` rules). Snapshot of the pre-change files: `/private/tmp/claude-501/s/236330946347/scratchpad/pre-toggle-index.html` and `pre-toggle-styles.css`.

## Addendum: default theme changed to light
On your instruction, light is now the default. The earlier dark default (sections above) is superseded. Changed: `index.html` (`<html data-theme="light">`, head script fallback `light`, toggle labels start at "Switch to dark theme"), `app.js` (comment only), `styles.css` (comment only), `CLAUDE.md` (visual-design line). A saved `dark` choice is still applied before first paint. Verified in headless Chrome: nothing saved loads light; a saved `dark` loads dark; the toggle switches both ways and saves the choice. Screenshot: `/private/tmp/claude-501/s/236330946347/scratchpad/default-light-shot.png`.
Not changed: `DESIGN_SYSTEM.md` (your file). It still says dark is the default in sections 1 and 8, and light is the default in section 12. Update it if you want the spec to match.
