# SEO Issue Register — kamalesh.dev

Date: 2026-12-25 · Stage B. Severity scale from the brief: **Critical** (crawling or indexing blocked), **High** (major technical failure), **Medium** (missing optimisation), **Low** (minor improvement). Status: all items are **Open** pending owner approval. No source code was changed.

## Critical

None found. Crawling and indexing are not blocked: `robots.txt` allows `/`, there is no `noindex`, the canonical points to the live URL, and the sitemap returns 200.

## High

| ID | Issue | Evidence | Proposed action | Needs approval |
|---|---|---|---|---|
| H-1 | Name in brief differs from site ("Kamalesh" vs "Kamaleshwaran"). **Resolved 2026-12-25:** the owner confirmed "Kamaleshwaran Kothandan" is the full name. The site is correct; the brief's shorter form is not used. | `index.html` title, H1, JSON-LD `name`, og:image alt | None. Keep the full name in all site text. | No (resolved) |
| H-2 | Requested routes (`/about`, `/enterprise-ai`, etc.) do not exist. Creating them changes routing and adds pages. | Single-page site; sitemap lists only `/` | Owner decides which sections deserve their own URL. Only add pages with unique, verified content. | Yes |

## Medium

| ID | Issue | Evidence | Proposed action | Needs approval |
|---|---|---|---|---|
| M-1 | Brief's recommended title (77 chars, adds "AI Systems Architect") conflicts with the approved title and the "do not merge titles" rule. | `<title>` is 51 chars | Keep current title unless owner approves a change within 50–60 chars. | Yes |
| M-2 | `Person` JSON-LD has no `alternateName`, `description`, `knowsAbout` or `ProfilePage` node. | JSON-LD `@graph` has `WebSite` and `Person` only | Add `ProfilePage` wrapper and `knowsAbout` from existing site text only (additive). Do not add `alternateName` unless the owner uses it. | Yes (content) |
| M-3 | `sameAs` lists 4 verified profiles. Brief asks for verified profiles only. | LinkedIn, GitHub, dev.to, YouTube are all linked from the page | Already correct. Owner confirms the four are the intended ones. | Confirm only |
| M-4 | Titles differ between page roles: the hero says "Forward Deployed Engineer", `Person.jobTitle` says "Principal Systems Engineer". | `index.html` lines 9, 126, `jobTitle` | Owner confirms which title should be primary in structured data. | Yes |
| M-5 | No analytics or Search Console tracking. Brief's monitoring section needs GSC (external) only, which needs no script. | No analytics found | Use Google Search Console and Bing Webmaster Tools (no site script). Add GA4 only if owner asks, with consent handling. | Yes (if GA4) |
| M-6 | IndexNow not set up. | No key file, no workflow | Add key file at root, and a submit step in CI. Owner must approve adding a CI secret or workflow. | Yes |
| M-7 | Articles and projects are loaded from external APIs. Static fallback markup exists but may go stale. | `app.js` lines 203–250; static `#grid` and `#articles` in `index.html` | Keep fallbacks in sync with the feed. Consider a build-time refresh (scope change, needs approval). | Yes (scope) |
| M-8 | Stray empty directory `https:/kamalesh.dev/` at repo root. | `ls -la` | Delete after owner confirms. Not tracked by git. | Yes |

## Low

| ID | Issue | Evidence | Proposed action | Needs approval |
|---|---|---|---|---|
| L-1 | `og:image` alt is set but `twitter:image:alt` is not. | `index.html` head | Add `twitter:image:alt` with the same text (additive, no content change). | No (additive) |
| L-2 | `og:image` is a 379 KB PNG. | `curl` size | Optimise to WebP/smaller PNG at the same 1200×630 size. Image-only change. | No (visual asset) |
| L-3 | Hidden `#experience` section is not visible to users; crawlers may ignore it. | `hidden` attribute | Leave as is. Changing visibility changes the page's presentation and needs approval. | Yes |
| L-4 | `robots.txt` AI-crawler block is advisory only. | `robots.txt` comment | Owner confirms the opt-out policy. No change. | Confirm only |
| L-5 | No `potentialAction` / SearchAction in `WebSite`. | JSON-LD | Not useful for a portfolio with no site search. Do not add. | — |
| L-6 | No `Article` / `BlogPosting` markup for dev.to articles, which live off-site. | Articles link to dev.to | Not applicable on this domain. Leave as is. | — |

## Stage B checks passed

- One `<h1>`; heading levels not skipped.
- Every `<img>` has `alt`; the single image has `width` and `height`.
- Every `target="_blank"` link has `rel="noopener"`.
- Canonical, robots, sitemap, robots.txt and og:image all resolve with 200 on the live domain.
- No `noindex` anywhere.
- JSON-LD parses (checked by inspection; no schema validator run in this pass).
- CSP is restrictive but does not block crawlers.

## Not yet tested (needs deployment or tools)

- Google Rich Results Test and Schema Markup Validator (need a public URL; the live URL is public, so this can be run next).
- Lighthouse SEO / a11y / performance (last run in `27-seo-implementation.md` on the local server; not repeated here).
- Mobile usability in Search Console (needs owner's GSC access).
- Broken-link crawl of all external links (not run; ~60 external links).
