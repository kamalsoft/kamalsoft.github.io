# 03 Existing functionality inventory

Every behaviour the redesign must keep working. Source: `app.js` and `index.html` in the working tree.

## Theme

| Feature | Behaviour | Storage | Selector |
|---|---|---|---|
| Colour theme toggle | Switches light and dark. Starts from system preference. | `localStorage` key `theme` (try/catch guarded) | `.theme-toggle` (two instances: drawer and footer) |

## Navigation

| Feature | Behaviour | Selector |
|---|---|---|
| Header nav | Links to in-page sections. Active link is marked with `aria-current` as you scroll. | `.inline-nav a`, IntersectionObserver |
| Mobile menu | Floating button opens an off-canvas drawer. Closes on link click, backdrop click, or Escape. Button label and `aria-expanded` update. | `#menu-btn`, `#menu`, `.menu-panel` |
| Scroll progress | Thin bar fills as the page scrolls. | `.progress` |
| Back to top | Link to `#top`. | `.to-top` |
| Smooth anchor offsets | In-page links land below the sticky header. | CSS, `scroll-margin` |
| Skip link | Jumps to `#main`. | `.skip` |

Anchor IDs that must keep working: `top`, `intro`, `about`, `work`, `projects`, `skills`, `writing`, `certifications`, `stack`, `contact`, `main`.

## Hero and intro

| Feature | Behaviour |
|---|---|
| Typewriter role line | Cycles four lines: the full role, then three focus areas. Types and deletes. Disabled under reduced motion; shows the full line instead. |
| Caret | Blinking cursor, disabled under reduced motion. |
| Statement reveal | Intro statement lines reveal on scroll (`line-mask` / `line-inner`). |
| Magnetic contact button | Follows the pointer on fine-pointer devices only. |
| Scroll cue | Link to `#intro`. |

## Reveal on scroll

Elements with reveal classes fade in when they enter the viewport. Skipped entirely under reduced motion, so content is visible without JavaScript-driven motion.

## Footer

| Feature | Behaviour |
|---|---|
| Footer inner transform | Moves with scroll on wide screens. Set to `none` on small screens. |
| Year | Set from the current date by a one-line script (`.copy-year`). |

## Open-source projects

| Feature | Behaviour | Data |
|---|---|---|
| Loader | Reads `projects.json` first. Falls back to the GitHub API. | `projects.json`, `api.github.com` |
| Search | Filters by name and description as you type. | `#q` |
| Language filter | Filters by language, populated from the data. | `#lang` |
| Show more | Shows 10 at a time. | `#grid-more` |
| Hidden repos | Excludes `kamalsoft.github.io`, `kamalsoft`, `fleetapp`, `m3u-editor`. Must be kept. | `HIDDEN` in `app.js` |
| Highlights | Adds a label to specific repos. | `HIGHLIGHT` in `app.js` |
| Live sites | Adds a live-site link for mapped repos. | `LIVE_SITES` in `app.js` |
| Status | Loading and error messages. | `#status`, `role="status"` |

## Writing

| Feature | Behaviour | Data |
|---|---|---|
| dev.to list | Loads articles, shows title, date and link. Dates use the browser locale. | dev.to API |
| Status | Loading and error messages. | `#articles-status` |
| LinkedIn list | Static list of 15 links, no JavaScript. | HTML |

## Experience, AI skills, certifications, stack, contact

Static HTML, no JavaScript behaviour. Links to external sites open in a new tab with `rel="noopener"`. Every external link must keep `target` and `rel`.

## Things that must not break

- The `#menu`, `#menu-btn` and `.theme-toggle` elements, because `app.js` looks them up by ID or class.
- `#grid`, `#q`, `#lang`, `#grid-more`, `#status`, `#articles`, `#articles-status`, because the loaders write into them.
- `projects.json` format, because the GitHub workflow writes it and the loader reads it.
- The GitHub Actions workflow, which commits `projects.json` daily.
