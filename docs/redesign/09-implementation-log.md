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

## Round: Editorial Paper preview applied to the app (2026-12-25)

Owner approved the preview look and the remaining items. Changes in `app/`:

- **Palette** (`app/theme.js`): LIGHT and DARK tokens replaced with the preview's Editorial Paper values. Light is still the default; the choice is still stored under `localStorage` key `theme`.
- **Fonts** (`app/theme.js`, `app/assets/fonts/`): Plus Jakarta Sans ExtraBold for headings, Inter Regular for body. Self-hosted Latin woff2 files, no font service. Plus Jakarta Sans Bold is registered but no component uses it. The old Courier Prime and Newsreader files are still in `app/assets/fonts/` but unused; they were not deleted because deletion was not approved.
- **Light/dark switch** (`app/components/Shell.js`, `ThemeToggle`): a ☀️ / 🌙 radio pair in the header. Each option has an accessible label ("Light mode" / "Dark mode"). Replaces the single glyph button.
- **Menu drawer** (`app/components/Shell.js`): slides from the left, beside the menu button.
- **Hero** (`app/components/Hero.js`): two-column layout with the portrait on wide screens, four product tags (text already on the site), wording unchanged. Single column on narrow screens.
- **About heading**: `app/components/About.js` gets a `heading` prop (default on). `app/index.js` passes `heading={false}`, so "About me" is removed on `/` only, as CLAUDE.md approves. `/about` keeps its heading.
- **Section labels** (`app/components/ui.js`): gradient bar removed from `Kicker`.

No new npm dependencies were added.

### Follow-up: portrait only in About (2026-12-25)

- The portrait was removed from the hero (`app/components/Hero.js`). It now appears only in the About section.
- About's portrait alt text changed to "Portrait of Kamaleshwaran Kothandan". The earlier "outdoors at sunset" wording was not supported by the photo.
- Verified in the browser: one portrait on `/` and one on `/about`.

### Follow-up: page transitions (2026-12-25)

- New `app/components/PageTransition.js`, wrapped around the root `Stack` in `app/app/_layout.js`.
- Leaving a page: clicks on internal page links fade the current page out (220ms), then navigate client-side. Hash links, new-tab links, downloads and modified clicks are unchanged.
- Opening a page: the new page dissolves in (420ms).
- Opacity only, so the fixed header and menu button stay fixed.
- The first page load is not animated, so prerendered HTML is visible without JavaScript.
- `prefers-reduced-motion`: no fades, navigation is immediate.
- Browser back and forward buttons get the dissolve-in only, not the fade-out.
- Verified in headless Chrome: opacity dips to 0 on link click, the URL changes without a reload, and the page ends at full opacity. With reduced motion there is no dip.

### Follow-up: focus on the current section (2026-12-25)

- On `/`, the section in view stays sharp. Sections before and after it are dimmed (opacity 0.4) and blurred (3px), so the reader's focus stays on the current section.
- Uses the same active-section tracking as the header links. Off when reduced motion is on, and on other pages.
- Also removed duplicate pointer-event props in `app/components/Section.js`.
- Checked in headless Chrome: Products sharp, all other sections blurred. All 15 UI checks pass.
- Fix: the empty `intro` spacer (same height as About) was winning the active-section check, so About was always blurred. `intro` is now skipped by the check; it still works as a scroll target. Verified: hero sharp at the top, About sharp at its position.
- Fix (follow-up): the `main` wrapper (and the footer) also registered scroll offsets at the hero's height, so after scrolling they became the active section and the hero stayed blurred when scrolled back up. Non-section offsets (`main`, `intro`, `footer`) are now excluded from the active-section check. Verified by stepping the scroll down and back up: the current section is sharp at each position.

### Follow-up: "Scroll ↓" cue removed (2026-12-25)

- Owner-approved removal of the hero "Scroll ↓" link on `/`, recorded in CLAUDE.md.
- The `#intro` anchor target stays, so existing links to it keep working.
- Build succeeds; 15/15 UI checks and the content, link and route checks pass.

### Follow-up: loading screen on every full load (2026-12-25)

- `app/components/SetupLoader.js` rewritten. It shows on every full page load (first visit, reloads, KK link, typed URLs). The old once-per-tab-session flag is removed.
- A module-level flag means client-side page changes inside the app do not replay it.
- Stays until the window has loaded and fonts are ready, but never less than 0.8s and never more than 2.4s.
- Progress bar with a real percentage, a framed KK mark and the site name. Click or any key skips it.
- Accessible: announced as a progress bar with live values. Reduced motion removes the animation.
- The eleven-language name cycling is removed as part of the redesign.
- Known limit: the prerendered page is painted before React hydrates, so the page can show for a fraction of a second before the loader appears. Removing that needs a static overlay in `scripts/inject-head.js`, which is a follow-up.
- Verified in headless Chrome: shows on first load and on reload, does not show on in-app page changes, gone within 3 seconds, content visible after.

### Follow-up: multi-language name on the loading screen (2026-12-25)

- The loading screen cycles the name through the eleven "Kamalesh" transliterations while the progress bar fills (about 200 ms per name), then settles on "Kamaleshwaran Kothandan" at 100%.
- Transliterations are the same list as before and still need checking before publishing (noted in the code).
- Verified in headless Chrome: names rotate during load and end on the full name. Loader test and UI suite pass.

### Loader review setting: 30 s (2026-12-25)

- `app/components/SetupLoader.js` holds for 30 s (`MIN_MS = 30000`, `MAX_MS = 30000`) so it can be reviewed. Progress fills over that time.
- **Before the commit, restore `MIN_MS = 800` and `MAX_MS = 2400`.**
- Progress value is now exposed as `aria-valuenow` (earlier it was not written to the page).

### Loader redesign: horizontal strip (2026-12-25)

- Removed the progress bar and the "Loading" / percentage labels.
- The name now sits inside a horizontal strip with a gradient border. The border glows in the accent colours and pulses; it stays still under reduced motion.
- Still cycles the eleven transliterations and settles on the full name. The 30 s review setting remains. Restore MIN_MS = 800 and MAX_MS = 2400 before the commit.
- Verified by screenshot in headless Chrome (light theme).

### Loader: normal timing, first load per tab (2026-12-25)

- Review setting removed: `MIN_MS = 800`, `MAX_MS = 2400`.
- The loader shows on the first load in a browser tab only. It is recorded in `sessionStorage` under `setup-loader-played`, as before. Reloads, page links and typed URLs in the same tab don't replay it; a new tab does.
- Verified in headless Chrome: first load shows; reload, page link and typed URL in the same tab do not; a new tab shows it again.

### Favicon (2026-12-25)

- Added the site's existing icons (`favicon.svg`, `favicon-32.png`, `apple-touch-icon.png`) to `app/public/`, so they're served and copied into the build.
- `app/scripts/inject-head.js` links them on every page, and removes Expo's generic `favicon.ico` link.
- Verified: the icons load (200), each page links them once, and the UI, content, link and CSP checks pass.
- New files in `app/public/`: copies of the root icon files. Keep them in sync if the root icons change.

### Favicon fix: dev server (2026-12-25)

- Symptom: the favicon did not show on the page in the dev server (port 8081). The dev server serves no icon links, so the browser used Expo's generic `/favicon.ico`.
- Fix: `app/app/_layout.js` adds the three site icon links to the page head when they're missing (client-side). `app/scripts/inject-head.js` still adds them to each prerendered page, so the build is unchanged.
- Verified in headless Chrome: the dev page and the build each have `icon /favicon.svg`, `icon /favicon-32.png` and `apple-touch-icon`, and the files return 200.
- If the browser still shows the old icon, hard-reload the tab; browsers cache favicons.

### About photo (2026-12-25)

- `app/components/About.js`: the wide-screen photo column is 340px (was 240px); the narrow-screen maximum is 400px (was 320px). The photo keeps its proportions.

### Repo cleanup (2026-12-26)

- Removed: `skillpack/` (now published from `kamalsoft/skill-pack`), the legacy root site (`index.html`, `styles.css`, `app.js`, `theme-init.js`, `fonts/`), `.nojekyll`, the `pre-*` snapshot copies and the `designbreakdown-*.png` previews, and three unused Courier Prime and Newsreader fonts plus `splash-icon.png`.
- Kept: `backup/pre-react-native/index.html`.
- Added `BingSiteAuth.xml` to the build copy step, so the Bing verification file is served again.
- Rollback: `git revert` the cleanup merge commit. The removed files are in history.
- The `/skillpack` URLs on kamalsoft.github.io and kamalesh.dev now return 404.

### Duplicates and /skillpack redirect (2026-12-26)

- Removed root duplicates of files that are served from `app/`: `favicon.svg`, `favicon-32.png`, `apple-touch-icon.png`, `kamalesh-photo.jpeg`. They were byte-identical.
- The build now copies `app/assets/kamalesh-photo.jpeg` to `/kamalesh-photo.jpeg`, because the structured data points there.
- `/skillpack` on kamalesh.dev now serves a short page (`app/public/skillpack/index.html`) that redirects to `https://skillpack.kamalesh.dev/`. Canonical points there too.
- Rollback: revert the merge commit.
