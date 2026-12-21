# 01 Current state audit

Audit of the live site (kamalsoft.github.io, served as kamalesh.dev) as of the working tree on top of commit `498ab105`. Source files were not changed by this audit; only files under `docs/redesign/` and screenshots in the scratchpad were created.

## Architecture

| Area | Finding |
|---|---|
| Type of site | Static site. One page (`index.html`), no routes beyond in-page anchors. |
| Framework | None. Plain HTML, CSS and vanilla JavaScript. |
| Package manager / build | None. No `package.json`, no bundler, no tests. |
| Hosting | GitHub Pages from the `main` branch. No `CNAME` file in the repo, so the custom domain is set in GitHub settings, not in code. |
| Stylesheet | `styles.css` (417 lines). Custom properties for colour, type scale and spacing; light by default, dark via `data-theme` or `prefers-color-scheme`. |
| Script | `app.js` (296 lines), one IIFE. |
| Breakpoints | 719px and below (mobile), 720px and up, 1000px and up. |
| Reduced motion | Handled in CSS and JS (`prefers-reduced-motion`). |

## Data sources

| Source | Where | How |
|---|---|---|
| Open-source repositories | `projects.json` | Generated daily by `.github/workflows/update-projects.yml` running `scripts/update-projects.js`. The workflow commits the file when it changes. |
| Repositories, fallback | GitHub REST API (`api.github.com/users/kamalsoft/repos`) | Called from the browser if `projects.json` fails. |
| Articles | dev.to API (`dev.to/api/articles?username=kamalsoft`) | Called from the browser on load. |
| Local data in code | `app.js` | `HIDDEN` repo list, `HIGHLIGHT` labels, `LIVE_SITES` URL map. |

No database, no server-side code, no API keys in the front end.

## Fonts and images

- Fonts: Google Fonts, Courier Prime (400, 700) and Newsreader (400, 500, 600), loaded from `fonts.googleapis.com`. No local `@font-face` files.
- Images: `kamalesh-photo.jpeg` (899 × 1599, about 74 KB, lazy-loaded), `favicon.svg`, `favicon-32.png`, `apple-touch-icon.png`.
- The photo appears in the About section (`.about-photo`) and is also used as `og:image`.

## SEO

- Present: `<title>`, meta description, Open Graph title, description, URL and image, icons.
- Missing: canonical link, `robots.txt`, `sitemap.xml`, structured data (JSON-LD), Twitter card tags.

## Accessibility

- Present: skip link, `aria-label` on the wordmark and the main nav, `aria-expanded` and `aria-controls` on the menu button, `role="status"` on loading messages, `aria-current` on nav links, reduced-motion handling.
- Gaps found:
  - On a 375px screen the hero buttons run past the right edge. "Contact" is cut off (see the mobile fold screenshot).
  - The typewriter role line is read out as it changes, with no way to pause it.
  - The header nav on mobile shows only the wordmark; the menu button is the only route to sections on small screens.
  - The footer email link inherited the dark link colour and was unreadable until fixed in this session.

## Issues found in the existing code

1. **Mobile hero overflow.** The hero `.actions` row does not wrap, so the four buttons added in this session exceed 375px width. Fix in the redesign (low risk).
2. **Stray closing tag.** `index.html` has a `</main>` with no matching `<main>` opener. Harmless in browsers, but it fails HTML validation. Candidate for correction after approval (low risk).
3. **Hero height.** The hero is `100vh`, so it fills very tall windows. This is why a 3200px test window produced an oversized hero.
4. **Untracked leftover.** `index.html-E` in the repo root is an old copy from a failed command. It is not part of the site and should be deleted after approval.
5. **Navigation.** The header nav has 8 links and the drawer has 10. Stack is in the drawer only. The header social links duplicate the hero and footer links.
6. **Performance not measured.** Lighthouse was not run in this audit (see the testing plan in `05-redesign-proposal.md`).

## Content changes since the baseline

The content baseline for the redesign is commit `44f4a0d4`, the last commit before the profile work. Content changed since then by your instructions:

- Profile positioning, title, meta and hero lines (`1c6edf14`).
- Professional experience section, 11 projects, no durations or client names, email in contact and footer (`ed588343`).
- Stack changes, MVC and ASP.NET version removal, About opening statement (`498ab105`).

These are recorded in `02-content-preservation-inventory.md`, which is generated from the current `index.html`.

## Discrepancies to report

Per the project rules, these are reported, not corrected silently:

- The Experience section and the LinkedIn writing list no longer match the original page structure. This was approved by you.
- The earlier draft brief asked for issuer names to be removed from certifications and for the "What I do" section to be merged. CLAUDE.md forbids removing content without approval, so those two are recorded as open decisions in `05-redesign-proposal.md`.
