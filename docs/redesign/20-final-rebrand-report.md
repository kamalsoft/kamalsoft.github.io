# 20 Final rebrand report

## Status
Implementation complete in the working tree, including this round's verification and corrections. **Not committed, pushed, published or deployed.** Waiting for your approval.

## What changed (visual)
- Dark indigo default (`#101025`); optional light theme (`#F7F6FC`), chosen from the drawer and remembered in this browser.
- Violet accent (`#8B78F6` dark, `#7058D8` light) replaces the previous cobalt.
- Soft indigo glow behind the hero only; the aurora gradient is on the top progress bar only.
- Header hairline after scrolling; dropdown on the elevated surface; cards on the surface token with a restrained hover shadow.
- Tags and chips on a faint primary tint.
- Link hover underline on card titles, so colour is not the only signal.
- 10px control radius; shorter motion (0.2 to 0.35s).

## Files
- Modified: `styles.css`, `index.html`, `app.js` (theme block only), `CLAUDE.md` (visual-design section appended).
- Created: `docs/redesign/14` to `20`; `docs/redesign/snapshots/pre-rebrand/` (`index.html`, `styles.css`, `app.js`, pre-rebrand state).
- Deleted: none in this step.

## Rollback snapshot (verified this round)
- `snapshots/pre-rebrand/` holds `index.html` (31,505 bytes, 533 lines), `styles.css` (24,986 bytes, 475 lines), `app.js` (13,764 bytes, 296 lines).
- Checksums (SHA-256): `index.html` `ee75967b…091088`; `styles.css` `bffa443e…861791`; `app.js` `840ceb59…de69b2e`.
- The snapshot parses as HTML and its script passes `node --check`.
- The snapshot holds the pre-token state (no new tokens, no `prefers-color-scheme` removal yet, no `localStorage` script). It is the correct restore point for this step.
- Last commit `498ab105` is a separate, independent restore point (`git checkout -- index.html styles.css app.js`).

## Test results (this round, current files)

| Test | Result |
|---|---|
| Lighthouse dark, desktop | PASS. Performance 100, Accessibility 100, Best Practices 100, SEO 100. LCP 0.5s, CLS 0 |
| Lighthouse dark, mobile | PASS. Performance 99, Accessibility 100, Best Practices 100, SEO 100. LCP 1.8s, CLS 0.008 |
| Lighthouse light, desktop | PASS. Performance 100, Accessibility 100, Best Practices 100, SEO 100. LCP 0.5s, CLS 0 |
| Lighthouse light, mobile | PASS. Performance 99, Accessibility 100, Best Practices 100, SEO 100. LCP 1.8s, CLS 0.008 |
| Contrast, 34 component and state pairs, both themes | PASS (see 18) |
| Legacy aliases, both themes | PASS. 21 of 21 resolve |
| Overflow, 320 to 1920, both themes | PASS |
| Theme default, toggle, persistence | PASS |
| Content, links, IDs, loaders, console | PASS |
| Security scan (below) | PASS |
| Keyboard walkthrough in a browser | NOT PERFORMED |
| Screen-reader test | NOT PERFORMED |
| Reduced motion with OS setting on | NOT PERFORMED |
| Zoom 200% and text spacing | NOT PERFORMED |
| Real devices | NOT PERFORMED |
| Network throttling and theme flash timing | NOT PERFORMED |

Lighthouse 12 ran against a local static server, using the installed Google Chrome in headless mode. Mobile CLS of 0.008 matches the original site's value.

## Security and privacy (this round)
- No external script, tracking or analytics terms found in any site file.
- No new hosts. Hosts used: the existing Google Fonts, GitHub API, dev.to, social and demo links.
- Secret-pattern search (GitHub tokens, OpenAI-style keys, AWS keys, private key headers): none in the site files.
- The theme script is inline and has no external source. The site sets no Content-Security-Policy; this was already so and is unchanged. Adding one is not in scope.
- Only `localStorage` key `theme` is written. Nothing is transmitted.
- No deployment, DNS, header or repository configuration changed.

## Corrections made this round
- The teal token is unused, not decorative (see 14).
- The muted token is used only for borders (see 14 and 15).
- Several token groups are defined but unused (see 15); kept as reserved.

## Screenshots (saved in the scratch folder)
`/private/tmp/claude-501/s/236330946347/scratchpad/rebrand2-shots/`:
- `dark-hero-1440.png`, `dark-hero-375.png`, `light-hero-1440.png`, `light-hero-375.png`
- `dark-stack-1440.png`, `light-stack-1440.png`
- `dark-exp-375.png`, `light-exp-375.png`

Round one: `/private/tmp/claude-501/s/236330946347/scratchpad/rebrand-shots/`.

## Decisions for you to confirm
1. **Dark default ignores the system setting** (required by the spec).
2. **Spec conflict on default**: section 12 says light; sections 1 and 8 and your request say dark. Dark applied.
3. **Earlier approvals superseded**: the light default with cobalt is replaced, as you asked.
4. **Reserved tokens**: unused status, highlight and spacing tokens are kept for future use.

## Outstanding
- The keyboard, screen-reader, reduced-motion, zoom, device and flash-timing checks above.
- Earlier QA documents (10 and 11) describe the redesign step before this rebrand. Use this document's results.
- No forms apart from one labelled search field on the Projects list.

## Rollback
1. Restore the pre-rebrand state: `cp docs/redesign/snapshots/pre-rebrand/index.html docs/redesign/snapshots/pre-rebrand/styles.css docs/redesign/snapshots/pre-rebrand/app.js .`
2. Return to the last commit: `git checkout -- index.html styles.css app.js` (this discards the whole redesign).
3. Do not `git reset` pushed commits; use `git revert`.

## Addendum: header theme toggle
Added a theme toggle to the desktop header (720px and wider). Phones keep the drawer toggle. Verified: visibility at 375 and 1440, click behaviour, label updates, and header screenshots in both themes. Changed: `index.html` (one button), `styles.css` (appended rules). Still not committed, pushed or deployed.

## Addendum: default theme changed to light
On your instruction, light is now the default. The earlier dark default (sections above) is superseded. Changed: `index.html` (`<html data-theme="light">`, head script fallback `light`, toggle labels start at "Switch to dark theme"), `app.js` (comment only), `styles.css` (comment only), `CLAUDE.md` (visual-design line). A saved `dark` choice is still applied before first paint. Verified in headless Chrome: nothing saved loads light; a saved `dark` loads dark; the toggle switches both ways and saves the choice. Screenshot: `/private/tmp/claude-501/s/236330946347/scratchpad/default-light-shot.png`.
Not changed: `DESIGN_SYSTEM.md` (your file). It still says dark is the default in sections 1 and 8, and light is the default in section 12. Update it if you want the spec to match.
