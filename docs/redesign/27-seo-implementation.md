# 27 — SEO implementation and verification

Date: 2026-12-22. Scope: `<head>` metadata, JSON-LD description, sitemap date, and the social image. Approved by the owner ("as recommended").

## Changes

| Item | Before | After |
|---|---|---|
| `<title>` | 77 chars | `Kamaleshwaran Kothandan | Forward Deployed Engineer` (51 chars) |
| `<meta name="description">` | 210+ chars | 156 chars, reuses the existing wording, drops "AI agent skills" and "that run without cloud dependencies" |
| `og:title`, `twitter:title` | long title | same as new `<title>` |
| `og:description`, `twitter:description` | 132 chars | same as new meta description |
| `og:image`, `twitter:image` | `kamalesh-photo.jpeg` (899×1599 portrait) | `og-image.png` (1200×630), new file |
| `og:image:width/height/alt` | 899 / 1599 / photo alt | 1200 / 630 / "Kamaleshwaran Kothandan, Forward Deployed Engineer" |
| WebSite JSON-LD `description` | — | same as new meta description |
| `og:locale`, `og:site_name`, `robots`, Twitter tags | added earlier | unchanged |
| `sitemap.xml` `lastmod` | 2026-12-21 | 2026-12-22 |

Person JSON-LD `jobTitle` is unchanged ("Principal Systems Engineer").

New asset: `og-image.png`, rendered from `kamalesh-photo.jpeg` and text with headless Chrome. The HTML source used for rendering was kept in the session scratchpad, not the repo.

## Verification

**Lighthouse 12 (local server, headless Chrome):**

| Preset | Performance | Accessibility | Best Practices | SEO |
|---|---|---|---|---|
| Mobile | 99 | 100 | 100 | 100 |
| Desktop | 100 | 100 | 100 | 100 |

Mobile LCP 1.8 s, CLS 0.008, TBT 0 ms. The local Python server does not compress or set cache headers, so the mobile "efficient cache" and "text compression" audits will differ on GitHub Pages.

**Rich Results Test:** not run. The Google tool needs a publicly reachable URL, and these changes are not deployed yet. Local check: both JSON-LD nodes parse and have their required properties. Neither node has a `potentialAction` (search box), so Google has no rich-result type to show for this page. The result is structured data for entity understanding only.

## Open items
- Deploy, then run the Rich Results Test and Search Console URL inspection on the live URL.
- Title and description are now shorter. If you want the old "Open-Source AI Builder" wording back, the title would exceed 60 characters.
- Rollback: `git checkout -- index.html sitemap.xml && rm og-image.png`.
