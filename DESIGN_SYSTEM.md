# kamalesh.dev — Indigo Aurora Design System

**Version:** 1.0
**Brand direction:** Indigo Aurora
**Design personality:** Futuristic AI · Premium · Minimal
**Default appearance:** Dark
**Alternative appearance:** Light

---

## 1. Brand vision

Create a premium personal technology portfolio representing modern engineering, applied AI, software architecture, and product development.

The visual identity should communicate:

- Technical depth and engineering credibility.
- Modern AI innovation.
- Professionalism and clarity.
- Confidence without unnecessary decoration.
- Simplicity, precision, and thoughtful craftsmanship.

### Design principles

1. Minimalism over decoration.
2. Strong typography and visual hierarchy.
3. Deep indigo as the foundation.
4. Violet and aurora accents used selectively.
5. Consistent spacing and alignment.
6. Subtle animation rather than distracting effects.
7. Excellent readability and accessibility.
8. Consistent visual behavior across desktop, tablet, and mobile.

Avoid excessive gradients, glowing borders, neon effects, oversized decorative graphics, and unnecessary glassmorphism.

---

## 2. Primary color palette

### Dark theme — Default

| Token                      | Hex       | Purpose                   |
| -------------------------- | --------- | ------------------------- |
| `--color-bg`               | `#101025` | Main page background      |
| `--color-bg-secondary`     | `#15152F` | Secondary sections        |
| `--color-surface`          | `#1C1C3A` | Cards and panels          |
| `--color-surface-elevated` | `#252548` | Elevated cards and menus  |
| `--color-border`           | `#303052` | Borders and dividers      |
| `--color-text-primary`     | `#F6F4FF` | Primary text              |
| `--color-text-secondary`   | `#C1BEDB` | Secondary text            |
| `--color-text-muted`       | `#9692B8` | Supporting text           |
| `--color-primary`          | `#8B78F6` | Primary brand accent      |
| `--color-primary-hover`    | `#A28FFF` | Hover and active states   |
| `--color-primary-soft`     | `#29234D` | Subtle accent backgrounds |
| `--color-secondary`        | `#45D5CE` | Secondary accent          |
| `--color-highlight`        | `#B9A9FF` | Selective highlights      |
| `--color-link`             | `#A99AFF` | Links                     |
| `--color-focus`            | `#B9A9FF` | Keyboard focus            |
| `--color-success`          | `#55C99A` | Success states            |
| `--color-warning`          | `#F2BD65` | Warning states            |
| `--color-danger`           | `#F07888` | Error states              |

### Light theme — Optional

| Token                      | Hex       | Purpose                   |
| -------------------------- | --------- | ------------------------- |
| `--color-bg`               | `#F7F6FC` | Main page background      |
| `--color-bg-secondary`     | `#EFEDF8` | Secondary sections        |
| `--color-surface`          | `#FFFFFF` | Cards and panels          |
| `--color-surface-elevated` | `#FFFFFF` | Elevated surfaces         |
| `--color-border`           | `#E1DDEF` | Borders and dividers      |
| `--color-text-primary`     | `#211D3B` | Primary text              |
| `--color-text-secondary`   | `#514B70` | Secondary text            |
| `--color-text-muted`       | `#77718F` | Supporting text           |
| `--color-primary`          | `#7058D8` | Primary brand accent      |
| `--color-primary-hover`    | `#5E46C5` | Hover and active states   |
| `--color-primary-soft`     | `#ECE8FF` | Subtle accent backgrounds |
| `--color-secondary`        | `#168F8B` | Secondary accent          |
| `--color-highlight`        | `#7058D8` | Selective highlights      |
| `--color-link`             | `#604BC4` | Links                     |
| `--color-focus`            | `#7058D8` | Keyboard focus            |
| `--color-success`          | `#18794E` | Success states            |
| `--color-warning`          | `#986000` | Warning states            |
| `--color-danger`           | `#B4233A` | Error states              |

**Important:** Semantic colors must be tested for WCAG contrast in their actual foreground/background combinations. Do not assume that every palette pairing automatically meets accessibility requirements.

---

## 3. Aurora gradient system

Gradients are brand accents, not default backgrounds.

### Primary aurora gradient

```css
linear-gradient(
  135deg,
  #7058E8 0%,
  #8B78F6 48%,
  #45D5CE 100%
);
```

### Subtle background glow

```css
radial-gradient(
  ellipse at 50% 0%,
  rgba(112, 88, 232, 0.16) 0%,
  rgba(69, 213, 206, 0.05) 35%,
  transparent 70%
);
```

### Dark hero treatment

Use a deep indigo background with one restrained radial glow behind the hero content. Text must remain high contrast and readable.

### Gradient restrictions

- Do not apply gradients to every card.
- Do not use gradients for long paragraphs or body text.
- Avoid continuously animated gradient backgrounds.
- Avoid bright neon glows around all interactive elements.
- Use gradient accents only for selected hero details, decorative elements, and occasional highlights.

---

## 4. Typography

The design should feel refined, editorial, and technical.

### Typography rules

- Preserve existing font files and font dependencies unless a change is explicitly approved.
- Use the existing display and body fonts where practical.
- Use a consistent monospace treatment for code, technical labels, and metadata.
- Do not introduce external font services or new runtime dependencies without approval.

### Type hierarchy

| Element                 |  Suggested size |  Weight |
| ----------------------- | --------------: | ------: |
| Hero heading            | 48–64px desktop | 600–700 |
| Section heading         |         30–40px |     600 |
| Card heading            |         19–23px |     600 |
| Body text               |         16–18px |     400 |
| Supporting text         |         14–15px |     400 |
| Labels / metadata       |         12–13px |     500 |
| Code / technical labels |         13–14px | 400–500 |

Use responsive typography with `clamp()` where appropriate. Avoid excessive uppercase text and unnecessary letter spacing.

---

## 5. Layout and spacing

Use a consistent spacing scale.

| Token        | Value |
| ------------ | ----: |
| `--space-1`  |   4px |
| `--space-2`  |   8px |
| `--space-3`  |  12px |
| `--space-4`  |  16px |
| `--space-5`  |  20px |
| `--space-6`  |  24px |
| `--space-8`  |  32px |
| `--space-10` |  40px |
| `--space-12` |  48px |
| `--space-16` |  64px |
| `--space-20` |  80px |
| `--space-24` |  96px |

### Layout rules

- Maximum content width: approximately 1200px.
- Keep consistent horizontal alignment across sections.
- Use generous vertical spacing between major sections.
- Avoid unnecessary full-width content blocks.
- Keep text line lengths comfortable.
- Use responsive card grids with consistent gaps.
- Do not introduce horizontal scrolling.

---

## 6. Component design

### Header and navigation

- Transparent or subtly tinted dark header.
- Sticky behavior only if compatible with existing functionality.
- Compact navigation with clear active states.
- Subtle border or background transition on scroll.
- Theme toggle must be accessible and functional.
- Mobile navigation must retain every existing destination.

### Buttons

**Primary button**

- Indigo background.
- High-contrast text.
- Rounded corners.
- Subtle hover transition.
- Visible keyboard focus.

**Secondary button**

- Transparent or surface background.
- Subtle border.
- Primary accent on hover.

**Text link**

- Clear contrast.
- Underline or another identifiable link treatment on hover.
- Never rely exclusively on color to communicate interactivity.

### Cards

- Use dark surface backgrounds.
- Use subtle borders.
- Rounded corners between 12px and 18px.
- Keep shadows restrained.
- Apply small elevation or border changes on hover.
- Avoid excessive glowing effects.

### Badges and labels

- Use muted accent backgrounds.
- Keep labels compact.
- Maintain readable contrast.
- Avoid excessive badge usage.

### Forms

- Clearly visible labels.
- Consistent input height and spacing.
- Distinct hover, focus, invalid, and disabled states.
- Accessible error messages.
- Preserve all existing submission and validation behavior.

---

## 7. Motion and interactions

Motion should be subtle, short, and purposeful.

Recommended durations:

- Hover transitions: 150–200ms.
- Button feedback: 150ms.
- Dropdown transitions: 180–220ms.
- Section reveal: 250–350ms.

Use restrained opacity and transform transitions.

Avoid:

- Large parallax effects.
- Excessive scroll-triggered animations.
- Continuous pulsing.
- Flashing or rapidly moving gradients.
- Animations that delay access to content.

Respect `prefers-reduced-motion`.

---

## 8. Theme behavior

Dark is the default theme.

The optional light theme must use the semantic token system rather than independent component-specific colors.

Requirements:

1. Default to dark when no saved preference exists.
2. Allow visitors to switch between dark and light.
3. Persist the visitor's preference using the existing approved storage approach, or an explicitly reviewed implementation.
4. Avoid a visible flash of the wrong theme during page initialization.
5. Ensure all components, menus, cards, forms, and interactive states respond to the selected theme.
6. Maintain readable contrast in both themes.
7. Do not introduce tracking or transmit theme preference externally.

---

## 9. Accessibility

Target WCAG 2.2 AA.

- Text contrast must meet applicable WCAG thresholds.
- All interactive elements must support keyboard navigation.
- Focus indicators must be visible.
- Images must have appropriate alternative text.
- Form controls must have accessible labels.
- Navigation must use semantic markup.
- Color must not be the only indicator of status.
- Respect reduced-motion preferences.
- Test both themes at mobile and desktop sizes.

---

## 10. Responsive behavior

Validate at minimum:

- 320px
- 375px
- 430px
- 768px
- 1024px
- 1440px
- 1920px

Requirements:

- No horizontal overflow.
- No clipped hero content.
- No overlapping navigation.
- Readable typography.
- Touch-friendly controls.
- Consistent card stacking.
- Accessible mobile navigation.

---

## 11. CSS architecture

Use centralized semantic tokens.

Example:

```css
:root,
[data-theme="dark"] {
  color-scheme: dark;

  --color-bg: #101025;
  --color-bg-secondary: #15152F;
  --color-surface: #1C1C3A;
  --color-surface-elevated: #252548;
  --color-border: #303052;

  --color-text-primary: #F6F4FF;
  --color-text-secondary: #C1BEDB;
  --color-text-muted: #9692B8;

  --color-primary: #8B78F6;
  --color-primary-hover: #A28FFF;
  --color-primary-soft: #29234D;
  --color-secondary: #45D5CE;
}

[data-theme="light"] {
  color-scheme: light;

  --color-bg: #F7F6FC;
  --color-bg-secondary: #EFEDF8;
  --color-surface: #FFFFFF;
  --color-surface-elevated: #FFFFFF;
  --color-border: #E1DDEF;

  --color-text-primary: #211D3B;
  --color-text-secondary: #514B70;
  --color-text-muted: #77718F;

  --color-primary: #7058D8;
  --color-primary-hover: #5E46C5;
  --color-primary-soft: #ECE8FF;
  --color-secondary: #168F8B;
}
```

All components should consume semantic variables. Avoid hardcoding theme-specific colors in individual component rules.

---

## 12. Brand consistency checklist

Before approving the redesign:

- [ ] light theme is the default.
- [ ] Dark theme is available and complete.
- [ ] Indigo Aurora colors are consistently applied.
- [ ] Gradients are restrained.
- [ ] Typography remains readable and consistent.
- [ ] Components share consistent spacing and radii.
- [ ] Header and navigation work on all screen sizes.
- [ ] Focus and hover states are visible.
- [ ] Accessibility requirements are tested.
- [ ] No horizontal overflow exists.
- [ ] No content, data, or existing functionality has been removed.
- [ ] No unapproved external dependencies have been introduced.

**This document is the authoritative visual design specification for kamalesh.dev.** Any future visual changes should follow this system.
