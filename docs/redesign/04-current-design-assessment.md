# 04 Current design assessment

## What the site looks like today

- Light by default, with a dark theme. Headings in Courier Prime (monospace) and body text in Newsreader (serif). Accent colour is cobalt `#455ce9`, used for primary buttons and small labels.
- Editorial layout: large type, generous whitespace, section kickers (Products, Code, Agents, Articles, Credentials), two-column About, card-like index lists with rules.
- Dark footer.
- Screenshots: `scratchpad/before/desktop-1440x900-fold.png`, `scratchpad/before/tablet-768x1024-fold.png`, `scratchpad/before/mobile-375x812-fold.png`.

## Strengths

- Clear typographic hierarchy and a consistent section pattern.
- Restrained motion, with a reduced-motion path.
- Strong, specific copy, which must be kept as is.
- Accessible basics in place: skip link, labels, status regions.

## Weaknesses

1. **Mobile hero overflow.** Buttons run off the 375px screen.
2. **Long sections.** Experience (11 entries), LinkedIn (15 links) and AI skills (4 long entries) make the page long. Density is high relative to the 3 to 4 proof points a visitor scans.
3. **Hero height.** The hero is full viewport height and holds only a name, a line and four buttons. Little of the page is visible on the first screen after the fold.
4. **Nav length.** Eight links in the header and ten in the drawer, with two lists of socials in the header and footer.
5. **Monospace headings** at large sizes are hard to scan at small widths and make long headings wrap awkwardly.
6. **No visual proof** of work: no product imagery or icons, only text cards.

## Comparison with the CLAUDE.md direction

| CLAUDE.md asks for | Current site | Assessment |
|---|---|---|
| Dark-first | Light by default | Conflict. Needs your decision. |
| Background `#101827`, surface `#182438`, primary `#3B82F6`, secondary `#22D3EE` | Cobalt `#455ce9`, neutral greys | Conflict. Needs your decision. The palette can be adopted as tokens in the existing CSS variables. |
| Space Grotesk, Inter, JetBrains Mono | Courier Prime, Newsreader | Conflict. CLAUDE.md also says not to add unnecessary external font dependencies. Recommendation: keep the existing fonts and document the difference. |
| Max width 1200 to 1320px, 12-column grid | Existing `--wrap` container | Compatible. |
| Card radius 12 to 16px | Current cards use square rules and pill tags | Compatible with a small change. |
| Sticky navigation | Header scrolls away | Change needed. |
| Active nav indicator | Exists (`aria-current`) | Keep. |
| Reduced motion | Exists | Keep. |
| Touch-friendly controls, no horizontal overflow | Overflow on 375px | Fix needed. |

## Conclusion

The site is in good shape structurally. The main problems are density, a hero that gives little on the first screen, and the mobile overflow. The redesign should reduce visual weight and make the proof points quicker to scan, without changing wording or removing content.
