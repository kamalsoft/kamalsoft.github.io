# 19 Content and functionality regression

## Baseline and candidate
Baseline: commit `498ab105` (HEAD). Candidate: working tree after this round.

## Results (this round)

| Check | Result |
|---|---|
| Visible text in baseline still present | PASS. 0 missing |
| Baseline links (72) still present, same target and rel | PASS. 0 missing; 73 in candidate (extra header link to Stack, not a new target) |
| Baseline anchor IDs still present | PASS. 0 missing. `main` added |
| Added visible UI labels | "Engineering", "Insights", "Show 5 more", "View all 15" |
| Experience entries | PASS. 11 (6 visible, 5 in a collapsed group) |
| LinkedIn items | PASS. 15 (5 visible, 10 in a collapsed group) |
| Certification issuers | PASS (unchanged) |
| Projects loader (`projects.json`) | PASS. "Showing 10 of 50 projects." |
| Articles loader (dev.to) | PASS. Articles render |
| Console messages on the live page | PASS. 0 |
| Overflow at seven widths, both themes | PASS (see 17) |
| Toggle, default, persistence | PASS (see 16) |

## Network and data
- `app.js` makes the same three fetches as before: `api.github.com` (repos), `projects.json` (same origin), `dev.to` (articles). No new request.
- `localStorage` is used once for the theme key.

## Changed in the code (not content)
- `app.js`: theme block only (diff checked).
- The drawer toggle's accessible name and title are now set by the theme script (text changed; visible label unchanged).

## Not changed
`projects.json`, `scripts/update-projects.js`, `.github/workflows/update-projects.yml`, external URLs, data sources, page title, meta description and Open Graph tags (verified unchanged in the baseline comparison of text and links).

## Not performed
- Click-through of every external link (72) in a browser. Verified by presence and attributes only.
- Manual checks of the dev.to and GitHub responses in a browser beyond the rendered result.

## Rollback
See 20.
