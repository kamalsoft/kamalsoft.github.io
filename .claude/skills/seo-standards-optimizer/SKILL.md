---
name: seo-standards-optimizer
description: Audit, implement, and verify SEO standards, structured data, metadata, semantic HTML, and Core Web Vitals for Kamalesh.dev.
---

# SEO & Web Standards Optimizer — Kamalesh.dev

Use this skill whenever creating, updating, or auditing pages, components, or configuration files for Kamalesh.dev.

## Project notes (override the generic examples below)

- The examples below are templates. Use the site's real values: the name "Kamaleshwaran Kothandan", the existing title, description, and JSON-LD, and the existing profile links. Never fill a placeholder such as `YOUR_GITHUB` with a guess.
- `CLAUDE.md` governs this site. Existing titles, meta descriptions, canonical URLs, structured data, Open Graph values, sitemap routes, and robots directives are not changed without the owner's approval. New, additive tags are allowed.
- Current site is a single page (`/`) in `index.html`, with `robots.txt` and `sitemap.xml` at the root.

## 1. Metadata & `<head>` Standards

Ensure every page/route has unique, descriptive metadata:

- **Title Tag:** 50–60 characters. Format: `Page Title | Kamalesh` (or primary keyword + name for homepage).
- **Meta Description:** 150–160 characters summarizing the page value with a clear call to action or hook.
- **Canonical URL:** Always include `<link rel="canonical" href="https://kamalesh.dev/[path]" />` to prevent duplicate content.
- **Viewport & Charset:**

```html
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
```

- **Robots:** Default to `<meta name="robots" content="index, follow" />` on public pages, and `noindex, nofollow` on staging/admin routes.

## 2. Open Graph & Twitter/X Cards

Include social sharing tags on all public routes:

```html
<!-- Open Graph -->
<meta property="og:type" content="website" /> <!-- Use "article" for blog posts -->
<meta property="og:url" content="https://kamalesh.dev/" />
<meta property="og:title" content="Kamalesh — Software Engineer" />
<meta property="og:description" content="Personal portfolio, projects, and technical writing by Kamalesh." />
<meta property="og:image" content="https://kamalesh.dev/og-image.png" /> <!-- 1200x630px -->
<meta property="og:site_name" content="Kamalesh.dev" />

<!-- Twitter / X -->
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="Kamalesh — Software Engineer" />
<meta name="twitter:description" content="Personal portfolio, projects, and technical writing by Kamalesh." />
<meta name="twitter:image" content="https://kamalesh.dev/og-image.png" />
```

## 3. Structured Data (JSON-LD)

Embed valid `application/ld+json` scripts in the `<head>`.

- **Homepage (Person & WebSite):** use `@graph` with a `Person` (name, url, jobTitle, sameAs) and a `WebSite` (name, url).
- **Blog / Articles:** use `BlogPosting` with `headline`, `datePublished`, `dateModified`, `author`, and `image`.
- **Projects:** use `SoftwareSourceCode` or `CreativeWork` where appropriate.

## 4. Crawling & Indexing (`robots.txt` & `sitemap.xml`)

`/robots.txt`:

```
User-agent: *
Allow: /

Sitemap: https://kamalesh.dev/sitemap.xml
```

`/sitemap.xml`:

- Include all canonical, indexable URLs.
- Update `<lastmod>` dates in `YYYY-MM-DD` format.
- Exclude drafts, redirects, and 404 pages.

## 5. Semantic HTML & Accessibility (a11y)

- Use landmark elements: `<header>`, `<nav>`, `<main>`, `<article>`, `<section>`, `<footer>`.
- **Heading hierarchy:** exactly one `<h1>` per page. Do not skip heading levels (h1 → h2 → h3).
- **Images:** every `<img>` has a descriptive `alt` (use `alt=""` for purely decorative images), explicit `width` and `height` to prevent layout shift (CLS), and `loading="lazy"` for below-the-fold images.
- **Links:** use descriptive anchor text (avoid "click here"). External links opening in new tabs must include `rel="noopener noreferrer"`.

## 6. Performance & Core Web Vitals

- **LCP (< 2.5s):** preload hero images/fonts, use modern image formats (WebP / AVIF), and avoid render-blocking scripts in `<head>` (use `defer` or `async`).
- **CLS (< 0.1):** reserve space for images, embeds, and dynamic content.
- **INP (< 200ms):** minimize heavy client-side JavaScript and keep hydration light.

## 7. Pre-Deploy Audit Checklist

When asked to audit or update Kamalesh.dev, verify:

- [ ] All routes have unique `<title>`, `<meta name="description">`, and canonical URLs.
- [ ] `og:image` exists, resolves with 200 OK, and is 1200x630px.
- [ ] JSON-LD validates without errors.
- [ ] `robots.txt` and `sitemap.xml` are accessible at the domain root.
- [ ] Single `<h1>` per page with logical heading order.
- [ ] No broken internal/external links or missing alt tags.
- [ ] Lighthouse SEO & Accessibility scores target 95+.
