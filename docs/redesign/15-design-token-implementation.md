# 15 Design token implementation

## Objective
Put colours and spacing into semantic tokens so that components read variables, not literal colours.

## Files inspected
`styles.css` (all rules), `index.html` (no inline styles with colours), `app.js` (no colours).

## Files changed
- `styles.css`: token blocks at the top; hardcoded colours in component rules replaced (footer rule, menu hovers, progress bar, outlines, card hover shadow, dropdown shadow, hero glow, focus outline, tags and chips background, dropdown background, input focus, link hover underline).
- `styles.css`: header hairline after scrolling (`.is-scrolled`); reveal transition 0.35s; card hover 0.2s.
- `styles.css`: the `prefers-color-scheme` block removed.

## Token structure
- Theme block `:root` (dark, 39 properties) and `[data-theme="light"]` (21 overrides).
- Semantic tokens: `--color-bg`, `--color-bg-secondary`, `--color-surface`, `--color-surface-elevated`, `--color-border`, `--color-text-primary`, `--color-text-secondary`, `--color-text-muted`, `--color-primary`, `--color-primary-hover`, `--color-primary-soft`, `--color-link`, `--color-focus`, `--color-on-primary`, `--color-secondary`, `--color-highlight`, `--color-success`, `--color-warning`, `--color-danger`, `--shadow-card`, `--glow`.
- Legacy aliases (21): `--bg`, `--hero`, `--dark`, `--surface`, `--ink`, `--muted`, `--hero-ink`, `--rule`, `--accent`, `--accent-hover`, `--on-accent`, `--on-dark`, `--accent-text`, `--aurora`, plus font, width and radius names (`--display`, `--sans`, `--wrap`, `--gutter`, `--radius`).

## Alias resolution (checked by script, this round)
All 21 aliases resolve to a concrete value in both themes. No `var()` is left unresolved. Example values:

| Alias | Dark | Light |
|---|---|---|
| `--bg` | `#101025` | `#F7F6FC` |
| `--ink` | `#F6F4FF` | `#211D3B` |
| `--muted` | `#C1BEDB` | `#514B70` |
| `--accent` | `#8B78F6` | `#7058D8` |
| `--accent-text` | `#A99AFF` | `#604BC4` |
| `--rule` | `#303052` | `#E1DDEF` |
| `--surface` | `#1C1C3A` | `#FFFFFF` |

## Token usage audit (this round)
- Defined and used: all semantic colour tokens the content needs.
- **Defined but not used by any rule** (reserved for future status and highlight states, not removed): `--color-secondary`, `--color-highlight`, `--color-success`, `--color-warning`, `--color-danger`, `--t-xl`, `--t-2xl`, and the spacing scale `--space-1` to `--space-24` (new rules may use them; existing rules keep their values to limit the diff).
- One variable is set by script, not CSS: `--d` (reveal delay per element, set in `app.js` / inline style). Not a missing definition.

## Hardcoded colours: search of the whole project (this round)

| Location | Literal | Decision |
|---|---|---|
| `styles.css` drawer scrim | `rgba(0,0,0,0.35)` | Intentional exception. Neutral overlay, same in both themes. |
| `index.html`, `app.js` | none found | No change needed. |
| `CLAUDE.md`, `DESIGN_SYSTEM.md`, `docs/` | hex values in documentation | Documentation only; not rendered. |
| `projects.json`, `scripts/` | none found | Not visual. |

## Results
Pass. No component colour is hardcoded except the scrim.

## Outstanding
- Legacy alias names remain to avoid a large rename; they are documented here.

## Rollback
Restore `styles.css` from `docs/redesign/snapshots/pre-rebrand/styles.css`.
