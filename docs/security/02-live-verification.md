# 02 — Live verification (kamalesh.dev, after deploy 2026-12-22)

Commits live: `a185007d` (merge of SEO and security hardening) and `8f0b8b2c` (Dependabot: actions/checkout bumped to v7.0.1, merged into main by the repo account).

## Lighthouse 12 on https://kamalesh.dev/

| Preset | Performance | Accessibility | Best Practices | SEO | LCP | CLS | TBT |
|---|---|---|---|---|---|---|---|
| Mobile | 99 | 100 | 93 | 100 | 1.6 s | 0.008 | 0 ms |
| Desktop | 100 | 100 | 93 | 100 | 0.5 s | 0 | 0 ms |

Best Practices is 93, not 100, because of the Cloudflare beacon described below. It is a console error: "Browser errors were logged to the console" and "Issues were logged". Lighthouse only reports these as issues, not as a score penalty on performance.

## Browser checks on the live site (headless Chrome, light and dark)

- Requests made: kamalesh.dev, dev.to (articles, direct from the browser), static.cloudflareinsights.com (blocked by CSP).
- Fonts: Courier Prime 400 and 700, Newsreader 400 and 600, all loaded from kamalesh.dev.
- Projects list: 10 items. Articles list: 5 items.
- Console: one CSP violation, for the Cloudflare beacon (below). No page errors.

## Finding: Cloudflare Web Analytics beacon (needs your decision)

Cloudflare injects `static.cloudflareinsights.com/beacon.min.js` into pages in browsers. It does not appear in a plain `curl` response, so it is added at the edge for browser requests. This means the site has analytics that were not in the plan, which said "no analytics". The CSP blocks it, so it sends nothing, and the page works. The cost is the console error and a Best Practices score of 93.

Options:
1. **Recommended:** turn off Web Analytics for kamalesh.dev in the Cloudflare dashboard (Analytics and Logs, Web Analytics, disable auto-install). The site then has no third-party requests and Best Practices returns to 100.
2. Keep it and allow `https://static.cloudflareinsights.com` in `script-src` and `connect-src`. This is a visitor-tracking service, so it needs your explicit approval.

Not changed in code: the CSP stays strict until you choose.

## Rich Results Test

Not run. The Google Rich Results Test needs an interactive test on the public URL, and I can't run it from here. Expected result: no rich-result type for this page, because the site has no search action and Person and WebSite are not rich-result types. Run it manually at https://search.google.com/test/rich-results with https://kamalesh.dev/.

## Branch protection and alerts (GitHub settings)

- Dependabot alerts: enabled.
- Branch protection on main: force-push and deletion blocked. Pull requests not required, so the daily project-list bot still pushes.
- Secret scanning and push protection: already enabled.
- Two-factor authentication: not checked here (not visible through the API). Confirm in GitHub account settings.

## Headers (Cloudflare)

Not set. Live responses still lack HSTS, X-Frame-Options, X-Content-Type-Options, Referrer-Policy and Permissions-Policy. Values to add are in `01-security-hardening-plan.md` section 7. Needs Cloudflare dashboard access.
