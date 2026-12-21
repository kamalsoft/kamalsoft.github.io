# 26 Implementation of the approved plan (doc 25 decisions)

Not committed or pushed. Changes are in the working tree on top of `eb939b7b`.

## Decisions applied (from your answers to doc 25)
| # | Decision | Applied as |
|---|---|---|
| 1 | Hero title | Kept "Principal Systems Engineer" |
| 2 | Hero sentence | Kept the current sentence |
| 3 | Palette | Kept Indigo Aurora |
| 4 | Fonts | Kept Courier Prime and Newsreader |
| 5 | Header | Single row: KK, Work, Products, AI Skills, Writing, Contact (CTA). Drawer keeps every destination |
| 6 | Flagship roles | PaycenterHub, DRM, Quick-e-Quote, RISE shown first; other seven in "Full archive (11 roles)" |
| 7 | Case studies | Kept current product text (no drafts) |
| 8 | Certifications | Kept as they are |
| 9 | Loaders | Build snapshot in the HTML; live loader still replaces it |
| 10 | SEO | Canonical, Open Graph, Person and WebSite JSON-LD, robots.txt, sitemap.xml |
| 11 | Background | Re-added (`.geo-grid`, both themes) |
| 12 | Documents | Kept in `docs/redesign/` |

## Changes
- **index.html**
  - Header: five links plus Contact as the CTA. The social links were removed from the header only; they remain in the hero, contact section and footer.
  - Drawer: "Work" points to `#experience` and "Products" points to `#work`. This is my mapping; swapping it is a one-line edit.
  - Experience: four flagship roles first, the other seven inside "Full archive (11 roles)". Text unchanged.
  - Loaders: the rendered project list (10 of 49) and dev.to list (5) are in the HTML. The "Loading…" text is gone from the HTML.
  - Head: `rel=canonical` at `https://kamalesh.dev/`; `og:url` and `og:image` changed from `kamalsoft.github.io` to `kamalesh.dev` to match; `twitter:card`; JSON-LD `WebSite` and `Person`.
  - `<body class="geo-grid">` restored.
- **app.js**: removed the line that set "Loading projects…" on start, so the snapshot text stays until the live data arrives.
- **styles.css**: `.inline-nav` aligned center; `.header-cta` rule; background rules restored.
- **robots.txt** (new): allow all, sitemap link.
- **sitemap.xml** (new): one URL, `https://kamalesh.dev/`.

## Checks run
- Anchors: every `href="#…"` resolves; no duplicate IDs; no loading text left in the HTML.
- Overflow: no horizontal overflow at 320, 375, 430, 768, 1024, 1440, 1920 in light and dark.
- Lighthouse (local copy): desktop 99 / 100 / 100 / 100; mobile 99 / 100 / 100 / 100 (performance, accessibility, best practices, SEO). Mobile LCP 1.8 s, CLS 0.008.
- Screenshots: header (aligned) and Experience at 1440 viewed.
- JSON-LD, HTML, `sitemap.xml` parse.

## Not done / needs your action
- **Domain mismatch:** the repo has no `CNAME`. The canonical is `https://kamalesh.dev/`, following CLAUDE.md. If the custom domain isn't configured in GitHub Pages, the canonical and sitemap point to an unreachable address.
- **Article JSON-LD:** not added. The articles are on LinkedIn and dev.to, so they aren't pages on this site.
- **Keyboard and screen-reader tests, reduced motion in a browser, and the 360 and 390 widths:** not run this round.
- **Mobile drawer:** the menu entries changed, so the drawer should be opened once in a browser.
- **Loader refresh:** the build snapshot is a copy of today's data. The daily workflow updates `projects.json`, but it does not regenerate the snapshot in `index.html`. Keeping the snapshot current needs a workflow change, which needs your approval.
- **Sitemap lastmod:** set to 2026-12-21 by hand.

## Rollback
Snapshots in `docs/redesign/snapshots/`: `pre-bg-removal/`, `pre-header/`, `pre-loader/`, `pre-experience/`, `pre-seo/`. Restore those files, or `git checkout -- index.html styles.css app.js` for the last committed version (this discards every uncommitted change in those files, so copy them first); delete `robots.txt` and `sitemap.xml` if they are not wanted.
