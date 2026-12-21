# 10 Testing report

## Method

- Static site, so no build step. Checks were run on the working tree against the baseline `498ab105` (extracted to a scratch folder with `git archive`).
- Screenshots: headless Chrome. Headless Chrome will not render a window narrower than 500px, so true 375px and 430px layouts were rendered inside a 375px or 430px iframe, which applies the same media queries.

## Results

| Check | Result |
|---|---|
| HTML tag balance (open and close) | Pass. Previously one unmatched `</main>`. |
| `app.js` syntax (`node --check`) | Pass, unchanged. |
| `styles.css` braces | Pass, 240 open and 240 close. |
| Original links present | Pass. All 72 baseline links are present. The header now has one extra link to Stack; the drawer already had one. |
| Original anchor IDs present | Pass. Added `main`. |
| Original visible text present | Pass. No text is missing. Four UI labels were added: "Engineering", "Insights", "Show 5 more", "View all 15". |
| Experience entries | 11 in the page: 6 visible, 5 in a closed `<details>`. |
| LinkedIn entries | 15 in the page: 5 visible, 10 in a closed `<details>`. |
| Projects loader (over http) | Pass. Status reads "Showing 10 of 50 projects". |
| Articles loader (over http) | Pass. Articles loaded. |
| Console errors | None from the page. The only message is the `projects.json` fetch blocked on `file://`, which is expected and does not happen over http. |
| Header dropdown | Pass. Opens and lists AI skills, Experience and Stack. |
| Mobile hero at 375px | Pass. Text wraps, all four buttons visible (baseline also passes). |
| Experience section, desktop | Pass. Three-column grid of cards. |
| Writing section, desktop | Pass. Articles list unchanged. |

## Not tested

- Lighthouse scores: not run. Not installed in this environment. Targets are in CLAUDE.md.
- Real device touch testing, and screen-reader testing: not run.
- Keyboard tab order through the new dropdowns: not run in a browser; both are native `<details>` elements, which are keyboard-operable by default.
- Dark theme: visual check not repeated after the card changes.
- Reduced motion: CSS was not changed for motion; the card hover transition uses the existing duration.

## Screenshots

In the scratch folder: `before/` (fold captures of the original) and `after/` and `verify/` (after the change).
