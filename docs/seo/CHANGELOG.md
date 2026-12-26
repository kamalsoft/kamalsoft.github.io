# SEO Changelog

## 2026-12-25 — Stage D (first approved step)

**Changed:** `index.html` — added `<meta name="twitter:image:alt">` with the same text as `og:image:alt`.

- Additive only. No existing title, description, canonical, JSON-LD, Open Graph value, sitemap or robots directive changed.
- Why: the Twitter/X card had an image but no alt text (issue L-1 in `SEO_ISSUE_REGISTER.md`).

**Verified:**
- `git diff` shows the single added line in `index.html`.
- The JSON-LD block still parses (1 block).
- One `<h1>` still present.
- Served locally: HTTP 200 and the tag appears in the response.

**Decision recorded (2026-12-25):** the owner confirmed the full name is "Kamaleshwaran Kothandan". The site keeps this spelling everywhere, and the brief's "Kamalesh Kothandan" is not used.

**Defaults applied (2026-12-25, owner choice):**
- Title kept as is.
- One page, no new routes.
- No project pages and no new articles.
- No analytics script.
- No IndexNow.
- Deleted the empty, untracked `https:/kamalesh.dev/` directory (`rmdir`, which refuses non-empty folders).
- `.gitignore` left unchanged.

## 2026-12-25 — IndexNow (owner approved)

**Added:** IndexNow key file `6e53c91b39d2644bddbedeab72c26643.txt` and workflow `.github/workflows/indexnow.yml`. Details: `docs/seo/INDEXNOW_SETUP.md`.

**Decisions recorded:** title kept. Analytics none. Project pages and articles none for now. The React Native rewrite and new routes are on hold: they need explicit approval, because CLAUDE.md prohibits replacing the framework and creating new pages needs unique content.

**Still open:** og-image optimisation; new routes and the React Native question.

**Rollback:** remove the one `twitter:image:alt` line from `index.html`.
