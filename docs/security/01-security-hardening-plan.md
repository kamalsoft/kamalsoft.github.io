# 01 — Security hardening plan (for discussion, nothing applied)

Status: **proposal**. No security code has been changed. Each item needs the owner's decision before it is applied.

## 1. What the site is (threat model)

- Static site on GitHub Pages (`kamalsoft/kamalsoft.github.io`, domain kamalesh.dev). No server code, no database, no login, no cookies, no forms that submit data.
- Only client-side storage: the theme choice in `localStorage` (`theme`).
- No `package.json`: no npm dependencies run in the browser or in CI.
- Third-party requests: Google Fonts (CSS and font files), `api.github.com` and `dev.to` (read-only public APIs, fetched by the browser), `projects.json` (same origin).
- The only scheduled automation is `.github/workflows/update-projects.yml` (daily at 06:00 UTC and manual). It writes `projects.json` with `contents: write`. It has no `pull_request` trigger, so forks cannot run it.
- No analytics, trackers or third-party scripts.

So the real assets are: the GitHub account and repo, the published content, and the visitors' browsers (which hold no personal data).

## 2. Findings and proposed fixes

Priority: H = high, M = medium, L = low.

| # | Area | Finding | Proposed fix | Pri |
|---|---|---|---|---|
| 1 | Account hacking | Repo and Pages are controlled by one GitHub account. A takeover would change the site. | Enable 2FA with passkeys, enable branch protection on `main` (no force-push, required review for changes), enable secret scanning and push protection. | H |
| 2 | Workflow supply chain | `actions/checkout@v4` is pinned to a tag, not a commit SHA. The job has `contents: write`. | Pin actions to full commit SHAs, add Dependabot for `github-actions`, set the workflow `permissions` to the minimum (already write-only on contents). | M |
| 3 | Browser hardening (XSS, injection) | External text (GitHub, dev.to) is inserted with `textContent`, which is safe. Article links from dev.to are used as `href` without a scheme check. The "Live site" link already requires http(s). | Require `https://` for article URLs, the same as the Live site check. | M |
| 4 | Content-Security-Policy | No CSP. An injected script would run with full page access. GitHub Pages cannot set HTTP headers. | Add a `<meta http-equiv="Content-Security-Policy">` tag: `default-src 'self'`; `script-src 'self'` (move the inline theme script to `theme-init.js` or use a hash); `style-src 'self' https://fonts.googleapis.com`; `font-src https://fonts.gstatic.com`; `connect-src 'self' https://api.github.com https://dev.to`; `img-src 'self' data:`; `form-action 'none'`; `base-uri 'self'`. | H |
| 5 | Headers GitHub Pages cannot set | No HSTS, `frame-ancestors` (clickjacking), `X-Content-Type-Options`, or `Permissions-Policy`. A meta tag cannot set `frame-ancestors`. | Put Cloudflare (or similar) in front of the domain and set these headers there. This is a DNS/account change, so it needs your approval. | M |
| 6 | Referrer leakage | No referrer policy. | Add `<meta name="referrer" content="strict-origin-when-cross-origin">`. | L |
| 7 | Third-party scripts | Google Fonts CSS has no Subresource Integrity (SRI) because its content changes. | Self-host the two existing fonts (same families, no new service). CLAUDE.md says no new font services without approval, so this is a decision for you. | L |
| 8 | Data scraping and AI training | robots.txt allows everything. Scrapers and AI training crawlers are not blocked. | Add named rules for AI crawlers (for example GPTBot, ClaudeBot, CCBot, Google-Extended, Bytespider, Applebot-Extended). These are advisory; well-behaved bots obey them, others do not. **Trade-off:** blocking AI answer-engine crawlers reduces visibility in AI search. Choose per bot. | M |
| 9 | Email harvesting | The address `kamalsoft@gmail.com` is in plain `mailto:` links (contact list, footer). | Keep it: it is the public contact. Options: a contact form (needs a backend or a form service, so a decision for you), or leave as is. | L |
| 10 | Antiforgery (CSRF) | No state-changing requests, no forms, no cookies, no logins. CSRF cannot apply today. | No change. If a form is added later, use a service with its own CSRF protection and set `form-action` in the CSP. | — |
| 11 | Data theft | No personal data collected, no analytics, no cookies, no third-party scripts. | No change. Keep it this way; any new script goes through review. | — |
| 12 | Injection into AI tools | The site has no LLM. Content from dev.to and GitHub is shown as text only. | No change now. If an AI assistant is added, treat all fetched text as untrusted input. | — |
| 13 | Local files in the repo | `.claude/settings.local.json` is untracked, and `.gitignore` is empty, so it could be committed by mistake. | Add `.gitignore` entries for `.claude/settings.local.json`. | L |
| 14 | Monitoring | No uptime or change alert. | GitHub notifications for Actions failures; optional uptime check. | L |

## 3. Proposed order of work (after your decisions)

1. Account and repo settings (items 1, 2): done in GitHub settings, no code change.
2. Code fixes (items 3, 6, 13): small edits.
3. CSP (item 4): test in a browser for console errors before publishing. Any inline script must be moved or hashed.
4. robots.txt AI rules (item 8): your choice per crawler.
5. Headers via Cloudflare (item 5) and self-hosted fonts (item 7): only with your approval.

## 4. Decisions needed from you

- Item 4: approve the CSP above, including moving the inline theme script to a file?
- Item 5: approve a proxy in front of kamalesh.dev (Cloudflare or similar), or skip?
- Item 7: approve self-hosting the existing fonts?
- Item 8: which AI crawlers to block, if any?
- Item 9: keep the plain email link?

## 5. Testing plan (per fix)

- Browser console with no CSP violations on desktop, tablet and mobile (Chrome, Safari, Firefox).
- Lighthouse Best Practices stays 100.
- Themes, search filter, "load more", dev.to and GitHub lists still load.
- `robots.txt` and `sitemap.xml` still return 200.

## 6. Status after "go ahead with the plan" (2026-12-22)

| # | Item | Status |
|---|---|---|
| 1 | GitHub account 2FA, branch protection, secret scanning | **Partly applied.** Secret scanning and push protection were already on. Dependabot alerts and branch protection (no force-push, no deletion, no required pull requests, so the daily bot commit still works) were enabled via the API. **2FA is not in the API: you need to enable it.** |
| 2 | Pin `actions/checkout` to commit SHA; Dependabot | **Applied.** Pinned to `11d5960a326750d5838078e36cf38b85af677262` (v4). Added `.github/dependabot.yml`. |
| 3 | Article links must be https | **Applied** in `app.js`. Non-https links render as plain text. |
| 4 | Content-Security-Policy | **Applied.** Inline theme script moved to `theme-init.js`. The meta CSP allows self, Google Fonts, `api.github.com` and `dev.to`. Tested: an injected inline script is blocked; no console errors or violations in light or dark theme. |
| 5 | Headers via Cloudflare (HSTS, frame-ancestors, etc.) | **Not applied: needs you.** The live domain is already proxied by Cloudflare, but I have no access to its dashboard. Live check: no HSTS, CSP, frame or content-type headers are sent. Add these as Cloudflare Response Header Transform rules (values in section 7). |
| 6 | Referrer policy | **Applied** (`strict-origin-when-cross-origin`). |
| 7 | Self-host fonts | **Applied** (you approved carrying out the pending items). The two existing families are in `fonts/` (7 WOFF2 files, SIL OFL) with `fonts/fonts.css`. Google Fonts is no longer requested; CSP is now `style-src 'self'`, `font-src 'self'`. Verified: all faces load in light and dark themes. |
| 8 | AI crawler rules in robots.txt | **Applied with a default choice:** training crawlers disallowed (GPTBot, ClaudeBot, CCBot, Google-Extended, Applebot-Extended, Bytespider, Meta-ExternalAgent). Search engines are still allowed. Change by editing `robots.txt`. |
| 9 | Email link | Kept, no change. |
| 10 | CSRF | No change needed (no forms). |
| 11 | Data theft | No change needed. |
| 12 | AI injection | No change needed (no AI on the site). |
| 13 | `.gitignore` for local settings | **Applied:** `.claude/settings.local.json`. |
| 14 | Monitoring | Not applied. Optional. |

Verification: Lighthouse after changes: mobile 99/100/100/100, desktop 100/100/100/100 (Performance/Accessibility/Best Practices/SEO). Console and CSP check in light and dark themes: no errors.

Rollback: `git checkout -- index.html app.js robots.txt .github/workflows/update-projects.yml && rm theme-init.js .github/dependabot.yml .gitignore`.

## 7. Cloudflare header values (for item 5, to add in the Cloudflare dashboard)

| Header | Value |
|---|---|
| Strict-Transport-Security | `max-age=31536000; includeSubDomains` |
| X-Content-Type-Options | `nosniff` |
| X-Frame-Options | `DENY` |
| Referrer-Policy | `strict-origin-when-cross-origin` |
| Permissions-Policy | `camera=(), microphone=(), geolocation=(), payment=()` |
| Content-Security-Policy | Optional: the meta CSP already covers it. Copy the same policy here to make it enforceable as a header, which also enables `frame-ancestors 'none'`. |
