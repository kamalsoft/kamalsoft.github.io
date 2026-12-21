# 07 Design system

Tokens come from the existing CSS custom properties in `styles.css`. No new colours, fonts or dependencies were introduced. Palette and fonts were kept as approved (light default, cobalt accent, Courier Prime and Newsreader).

## Tokens in use

| Token | Value (light) | Use |
|---|---|---|
| `--bg` | #e9eaeb | Page background |
| `--surface` | #ffffff | Cards, nav panel |
| `--ink` | #1c1d20 | Text |
| `--muted` | rgba(28,29,32,.72) | Secondary text |
| `--rule` | rgba(28,29,32,.175) | Borders |
| `--accent` | #455ce9 | Calls to action, kicker labels |
| `--display` | Courier Prime | Headings |
| `--sans` | Newsreader | Body |

Dark theme values are unchanged and come from the existing `data-theme="dark"` block.

## Components added

| Class | Purpose |
|---|---|
| `.index-list.card-grid` | Card layout for an existing index list. 1 column on mobile. |
| `.cols-2`, `.cols-3` | Column counts from 720px and 1000px. |
| `.compact` | Tighter card padding (certifications). |
| `.collapse` | `<details>` wrapper for content that is collapsed by default. Its summary uses `.btn`. |
| `.nav-group`, `.nav-panel` | Grouped header navigation as a native disclosure. |

## Radius and spacing

- Card radius 12px (CLAUDE.md range is 12 to 16px). Buttons keep the existing 4px radius.
- Card padding 24px, compact cards 18px and 20px. Grid gap 16px.
