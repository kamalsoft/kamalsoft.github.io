# SEO Baseline Audit — kamalesh.dev

Date: 2026-12-25 · Scope: Stage A (discovery) and Stage B (technical audit). Read-only: no source files were changed.

## 1. Repository and architecture (Stage A)

| Item | Finding |
|---|---|
| Framework | None. Hand-written static site: `index.html`, `styles.css`, `app.js`, `theme-init.js`. |
| Build system | None. No `package.json`, no bundler. `scripts/update-projects.js` is a Node script run by CI only. |
| Rendering | Static HTML served as-is. Client-side JavaScript then fills two lists from external APIs (see §4). |
| Routing | Single page `/` (`index.html`). In-page anchors only (`#work`, `#projects`, `#skills`, `#writing`, `#certifications`, `#about`, `#stack`, `#contact`). |
| Hosting | Cloudflare in front (`server: cloudflare`). No `CNAME` file in the repo, so the custom domain is configured outside the repo. Origin host is not confirmed from the repo. |
| Deploy | Repo `kamalsoft/kamalsoft.github.io`; a scheduled workflow (`update-projects.yml`, daily 06:00 UTC) rewrites `projects.json` and pushes to `main`. |
| Metadata source | Hard-coded in `index.html` `<head>`. No SEO library. |
| Sitemap | `sitemap.xml`, one URL: `https://kamalesh.dev/`, `lastmod` 2026-12-22. |
| robots | `robots.txt`: `Allow: /`, sitemap reference, and `Disallow: /` for GPTBot, ClaudeBot, CCBot, Google-Extended, Applebot-Extended, Bytespider, Meta-ExternalAgent. |
| Canonical | `<link rel="canonical" href="https://kamalesh.dev/">`. |
| Structured data | One `application/ld+json` block with `@graph`: `WebSite` and `Person` (`sameAs`: LinkedIn, GitHub, dev.to, YouTube). |
| Analytics | None found in `index.html`, `app.js`, `theme-init.js` or `styles.css`. |
| Fonts | Local only (`fonts/fonts.css`, `.woff2` files). No external font service. |
| Images | `og-image.png` (1200×630), `kamalesh-photo.jpeg` (899×1599, `loading="lazy"`), favicons, apple-touch-icon. |
| Redirects | None. No `_redirects` or `.htaccess`. |
| Verification file | `BingSiteAuth.xml` at repo root (Bing Webmaster verification). Contents are not reproduced in this document. |
| Stray artifact | A directory named `https:/kamalesh.dev/` at repo root, containing no files. Git does not track it. Likely a mistaken `mkdir`. Safe to delete after approval. |

### How Googlebot and Bingbot receive the HTML

- The initial HTML contains the full `<head>`, the hero `<h1>`, all section headings, the about text, the "What I do" text, the certifications, the stack and the contact links.
- Two lists are fetched at runtime:
  - `projects.json` (54 entries) plus the GitHub API, filling `#grid`.
  - The dev.to API, filling `#articles`.
- Both lists have static fallback markup in `index.html` (`#grid` around line 339; `#articles` around line 408). Crawlers that do not run JavaScript still see the fallback items.
- Googlebot renders JavaScript. Bingbot's rendering is less reliable, so the fallback markup is important.
- The Content-Security-Policy allows `connect-src` only to `api.github.com` and `dev.to`. Any change to these sources requires a CSP change.

## 2. Live verification (read-only, 2026-12-25)

| URL | Status | Type | Size |
|---|---|---|---|
| `https://kamalesh.dev/` | 200 | text/html | 42,792 B |
| `https://kamalesh.dev/robots.txt` | 200 | text/plain | 326 B |
| `https://kamalesh.dev/sitemap.xml` | 200 | application/xml | 198 B |
| `https://kamalesh.dev/og-image.png` | 200 | image/png | 379,438 B |

- The live HTML is byte-identical to the local `index.html`.
- `Cache-Control: public, max-age=0, must-revalidate`.

## 3. Metadata inventory (homepage, `/`)

| Field | Current value | Length |
|---|---|---|
| `<title>` | Kamaleshwaran Kothandan \| Forward Deployed Engineer | 51 chars (within 50–60) |
| `<meta name="description">` | Forward deployed engineer and open-source AI builder turning enterprise problems into governed, local-first AI software, developer tooling and edge systems. | 156 chars (within 150–160) |
| `<link rel="canonical">` | https://kamalesh.dev/ | — |
| `<meta name="robots">` | index, follow | — |
| `og:title` / `twitter:title` | Same as `<title>` | — |
| `og:description` / `twitter:description` | Same as meta description | — |
| `og:image` / `twitter:image` | https://kamalesh.dev/og-image.png (1200×630, alt set) | — |
| `og:type`, `og:url`, `og:site_name`, `og:locale` | website, `/`, Kamalesh.dev, en_US | — |
| `twitter:card` | summary_large_image | — |
| `<html lang>` | en | — |
| `<meta name="viewport">` | width=device-width, initial-scale=1 | — |

## 4. Content and structure

- One `<h1>` ("Kamaleshwaran Kothandan"), in the hero.
- Heading order: h1 → h2 → h3. No skipped levels found in the grep of headings.
- Every `<img>` has `alt` text. Only one image is present in the HTML source (`#about`).
- Every `target="_blank"` link has `rel="noopener"`.
- The hidden `#experience` section (`hidden` attribute) holds 11 company entries. It is not displayed, and crawlers that honour `hidden` will not treat it as visible content.
- `Person.jobTitle` is "Principal Systems Engineer". The hero and title say "Forward Deployed Engineer". These are two titles on one page. CLAUDE.md says not to merge or reinterpret titles without approval.

## 5. Issues observed that need an owner decision (see SEO_ISSUE_REGISTER.md)

1. **Name mismatch with the brief.** The brief uses "Kamalesh Kothandan". The site uses "Kamaleshwaran Kothandan" everywhere (title, H1, JSON-LD, alt text). CLAUDE.md §2.3 says a content discrepancy must be reported and never silently corrected. This is a **STOP** item. No name was changed.
2. **Title and description wording.** The brief's recommended title ("Kamalesh Kothandan | Forward Deployed Engineer & AI Systems Architect") is 77 chars and adds a new professional title. This needs approval.
3. **Requested routes do not exist.** `/about`, `/forward-deployed-engineer`, `/enterprise-ai`, `/local-first-ai`, `/projects`, `/writing`, `/contact` are not in the repo. Creating them changes routing and adds pages. CLAUDE.md prohibits route changes without approval, and the brief warns against thin pages.
4. **Requested project pages (Resonique, Cloud Compass)** need content (architecture, benchmarks, privacy claims) the repo does not contain. Benchmarks cannot be invented.
5. **Requested articles** (six titles) would be new content written for the owner. This needs approval and the owner's own input for author-voice and facts.
6. **Analytics and consent.** No analytics exists. The brief's GA4 section would add a tracking script. Not added without approval.
7. **IndexNow.** Not implemented. It needs a key file at the domain root, which is public by design. The key must not be committed to any secret store. This needs approval.

## 6. Stage A conclusion

The site is a small, valid, static single-page site with working crawl files and correct core metadata. Most of the brief's technical items are already in place. The main gaps are the requested multi-page architecture, a few additive tags, and the owner decisions in §5.

Full issue list and severity ratings: `docs/seo/SEO_ISSUE_REGISTER.md`.
