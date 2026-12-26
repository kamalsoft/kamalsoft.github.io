# CLAUDE.md — kamalesh.dev Website Redesign

**Project:** Personal Portfolio Website Redesign  
**Website:** https://kamalesh.dev/  
**Objective:** Premium Engineering, Enterprise Technology & Applied AI Portfolio  
**Implementation mode:** Visual and UX redesign only  
**Primary constraint:** Zero changes to existing content, data, business logic, APIs, integrations or functionality.

---

# 1. PROJECT OBJECTIVE

Redesign the existing kamalesh.dev website into a premium, modern, technically sophisticated personal portfolio.

The website should communicate professional engineering expertise, enterprise architecture capabilities, practical AI development, independent projects and technical contributions.

The design should take inspiration from:

- Linear — interface clarity and consistency.
- Vercel — modern developer-oriented design.
- Stripe — typography and visual hierarchy.
- GitHub — technical project presentation.
- Anthropic — understated, thoughtful visual language.

These are visual references, not templates to copy.

## Core design direction

- Premium dark-first visual experience.
- Modern editorial typography.
- Clear information hierarchy.
- Consistent reusable UI components.
- Strong project and product presentation.
- Responsive desktop, tablet and mobile layouts.
- Subtle and purposeful animations.
- Accessible, performant interface.

# 2. NON-NEGOTIABLE DATA PRESERVATION POLICY

This is a presentation redesign, NOT a content rewrite or application rebuild.

Claude must preserve all existing information exactly as it currently exists.

## 2.1 Prohibited changes

DO NOT:

1. Rewrite existing descriptions.
2. Correct spelling or grammar.
3. Change professional titles.
4. Change company names or employment details.
5. Change dates, durations or career information.
6. Modify project names or descriptions.
7. Modify existing GitHub repository URLs.
8. Modify external website URLs.
9. Delete existing content.
10. Invent new professional achievements.
11. Invent technologies, certifications or skills.
12. Change contact information.
13. Change social media links.
14. Modify API response structures.
15. Modify database schemas.
16. Change existing integrations.
17. Replace existing data sources.
18. Change routing or URL structures.
19. Remove existing features.
20. Change existing business logic.

## 2.2 Permitted changes

Claude MAY:

- Change visual layouts.
- Change typography.
- Change colors.
- Change spacing and alignment.
- Change component styling.
- Change card arrangements.
- Change navigation presentation without removing destinations.
- Add CSS animations.
- Add visual illustrations.
- Add decorative backgrounds.
- Improve responsive layouts.
- Improve accessibility without changing content.
- Improve loading and error-state presentation.
- Refactor presentation components when functionality remains equivalent.

## 2.3 Content integrity validation

Before implementation:

1. Identify every existing content source.
2. Record all visible text.
3. Record all navigation destinations.
4. Record all external links.
5. Record all project identifiers.
6. Record existing API endpoints and data contracts.
7. Record all interactive features.
8. Create a baseline content inventory.

After implementation:

- Compare all original text against the redesigned website.
- Compare all links and destinations.
- Verify that all original sections remain accessible.
- Verify that all original functionality continues working.
- Report any discrepancies.

If an existing content discrepancy is discovered, STOP and report it. Never silently correct it.

# 3. MANDATORY INITIAL AUDIT

Do not modify source code during the initial audit.

First inspect:

- Repository structure.
- Existing framework.
- Package manager.
- Existing dependencies.
- Routing configuration.
- Components and layouts.
- Styling architecture.
- CSS variables and themes.
- Data sources.
- API integrations.
- Image assets.
- Fonts.
- Existing animations.
- SEO metadata.
- Responsive breakpoints.
- Accessibility implementation.

Identify the current architecture and recommend the smallest possible implementation changes.

Do not introduce another framework or replace existing infrastructure, except as approved in "Owner-approved change: React Native rewrite" at the end of this file.

## Required audit documents

Create:

`docs/redesign/`

Generate the following documents:

1. `01-current-state-audit.md`
2. `02-content-preservation-inventory.md`
3. `03-existing-functionality-inventory.md`
4. `04-current-design-assessment.md`
5. `05-redesign-proposal.md`
6. `06-risk-assessment.md`

Include discovered issues, dependencies and implementation constraints.

# 4. DESIGN SYSTEM

Create a reusable design system using the existing styling architecture.

## 4.1 Color palette

Recommended initial palette:

| Token | Color | Purpose |
|---|---|---|
| Background | #101827 | Main background |
| Surface | #182438 | Cards and panels |
| Surface Elevated | #223047 | Elevated components |
| Primary | #3B82F6 | Main accent |
| Secondary | #22D3EE | AI highlights |
| Text Primary | #F8FAFC | Main text |
| Text Secondary | #94A3B8 | Secondary text |
| Border | #334155 | Borders |
| Success | #22C55E | Success states |
| Warning | #F59E0B | Warning states |
| Error | #EF4444 | Error states |

Use semantic design tokens rather than hardcoding colors throughout components.

Preserve any existing theme functionality if present.

## 4.2 Typography

Preferred fonts:

- Headings: Space Grotesk.
- Body: Inter.
- Code and technical labels: JetBrains Mono.

Requirements:

- Consistent type scale.
- Responsive heading sizes.
- Appropriate line heights.
- Readable paragraph widths.
- Consistent font weights.

Use existing local font assets where suitable. Do not introduce unnecessary external font dependencies.

## 4.3 Layout system

Recommended:

- Maximum content width: approximately 1200–1320px.
- Desktop: 12-column grid.
- Tablet: 6-column grid or equivalent.
- Mobile: single-column layout.
- Section spacing: consistent vertical rhythm.
- Card radius: 12–16px.
- Subtle borders and shadows.

All dimensions should be responsive.

# 5. HOMEPAGE REDESIGN

Preserve the existing content and sections, but redesign their visual hierarchy.

Recommended visual order:

1. Header and navigation.
2. Hero / professional introduction.
3. Expertise and capabilities.
4. Featured products.
5. Open-source projects.
6. AI skills and developer workflows.
7. Professional experience.
8. Writing and articles.
9. Certifications.
10. Technology stack.
11. About.
12. Contact.
13. Footer.

IMPORTANT:

This is a proposed visual order, not authorization to remove or rewrite any existing section.

If the existing website has a different content structure, map all original sections to the redesigned structure and document the mapping.

# 6. HEADER AND NAVIGATION

Implement:

- Minimalist branding.
- Sticky navigation.
- Responsive mobile menu.
- Active navigation indicator.
- Smooth section navigation where applicable.
- Clear contact destination.
- Accessible focus states.

Organize existing navigation destinations into logical visual groups.

Suggested navigation presentation:

- Home
- Work
- Engineering
- Insights
- About
- Contact

Submenus may group existing destinations, but every original destination must remain accessible.

Do not change existing route paths.

# 7. HERO SECTION

Create a premium introductory experience.

Visual requirements:

- Strong headline hierarchy.
- Existing professional introduction.
- Existing professional designation.
- Existing calls to action.
- Subtle gradient or technical background.
- Optional existing portrait or approved visual asset.
- Responsive composition.

Avoid:

- Invented achievements.
- Invented statistics.
- Fake experience counters.
- Unsupported customer logos.
- Fake testimonials.
- Artificial social proof.

The hero must communicate expertise without changing the underlying message.

# 8. EXPERTISE AND CAPABILITIES

Use visually consistent capability cards.

Possible visual categories based on existing website content:

- Forward Deployed Engineering.
- Enterprise Modernization.
- Applied AI.
- Local-First AI Systems.
- Edge Computing.
- Software Architecture.

Only display categories supported by existing content.

Each card should support:

- Existing heading.
- Existing description.
- Relevant icon.
- Subtle hover interaction.

Do not add new claims.

# 9. FEATURED PRODUCTS

Give existing products prominent presentation.

Products currently identified for visual review include:

- Resonique.
- Cloud Compass.

Verify their exact names, descriptions, URLs and existing information against the website before implementation.

Design each product presentation with:

- Product name.
- Existing description.
- Relevant technical illustration.
- Existing product links.
- Existing demonstration or repository links, where available.

Do not invent product capabilities or claim that a product has functionality not supported by the existing content.

Use dedicated product components with reusable styling.

# 10. OPEN-SOURCE AND AI SKILLS

Create a modern technical showcase.

Features:

- Responsive project cards.
- Category labels.
- Existing project descriptions.
- Existing repository links.
- Existing language and technology labels.
- Loading states.
- Empty states.
- Error states.

Preserve all existing repository integrations.

Do not fabricate GitHub statistics, stars, forks, contribution counts or repository activity.

Do not modify API contracts.

If the existing data-loading system is retained, its existing functionality must remain intact.

# 11. PROFESSIONAL EXPERIENCE

Use a clean vertical timeline or equivalent structured layout.

Each existing experience entry should preserve:

- Company name.
- Professional designation.
- Dates.
- Existing description.
- Existing technology references.
- Existing project information.

Provide expandable content only when necessary.

Do not change employment chronology or professional claims.

# 12. WRITING, CERTIFICATIONS AND TECHNOLOGY STACK

## Writing

Use editorial cards with:

- Existing article title.
- Existing description.
- Existing date, where available.
- Existing article destination.

## Certifications

Use a compact credential grid.

Preserve original certification names, issuing organizations and associated URLs.

## Technology stack

Use categorized technology groups.

Use existing categories and technologies.

Do not add technologies simply because they are popular or visually attractive.

# 13. ABOUT AND CONTACT

Preserve all original personal and professional information.

Use a visually balanced profile section.

Contact section should have:

- Existing contact details.
- Existing professional social links.
- Existing contact functionality.
- Clear visual hierarchy.

Do not expose additional personal information or add unapproved contact channels.

# 14. ANIMATION AND INTERACTION

Use restrained animations.

Approved:

- Subtle hero background movement.
- Card hover elevation.
- Smooth transitions.
- Navigation state changes.
- Scroll-based reveals.
- Button interaction feedback.
- Subtle gradient transitions.

Requirements:

- Respect prefers-reduced-motion.
- Avoid layout shifts.
- Avoid excessive JavaScript animation libraries.
- Maintain mobile performance.
- Preserve keyboard accessibility.

Do not add animations that obscure information or prevent interaction.

# 15. RESPONSIVE DESIGN

Validate at minimum:

| Viewport | Target |
|---|---|
| Small mobile | 320px |
| Standard mobile | 375px |
| Large mobile | 430px |
| Tablet | 768px |
| Laptop | 1024px |
| Desktop | 1440px |
| Large desktop | 1920px |

Requirements:

- No horizontal overflow.
- No clipped text.
- No overlapping navigation.
- Responsive images.
- Consistent spacing.
- Readable typography.
- Touch-friendly controls.
- Appropriate card stacking.

# 16. ACCESSIBILITY

Target WCAG 2.2 AA.

Validate:

- Color contrast.
- Semantic HTML.
- Heading hierarchy.
- Keyboard navigation.
- Focus visibility.
- Image alternative text.
- Accessible navigation.
- Form labels.
- Screen-reader compatibility.
- Reduced-motion support.

Do not sacrifice accessibility for visual effects.

# 17. PERFORMANCE AND SEO

Preserve existing SEO content and configuration.

Do not change:

- Existing page titles.
- Meta descriptions.
- Canonical URLs.
- Structured data.
- Open Graph information.
- Sitemap routes.
- Robots directives.

Unless a change is strictly necessary for rendering correctness, document it and request approval.

Performance objectives:

- Minimize unnecessary dependencies.
- Optimize images.
- Lazy-load noncritical images.
- Prevent layout shifts.
- Minimize unused CSS and JavaScript.
- Avoid unnecessary re-rendering.

Use Lighthouse as a validation tool.

Aim for:

- Performance: 90+
- Accessibility: 95+
- Best Practices: 95+
- SEO: 95+

These are targets, not permission to remove features or content to achieve a score.

# 18. COMPONENT ARCHITECTURE

Use the existing component architecture wherever possible.

Recommended component responsibilities:

- Header
- Navigation
- MobileNavigation
- HeroSection
- SectionHeading
- CapabilityCard
- FeaturedProjectCard
- OpenSourceCard
- SkillCard
- ExperienceTimeline
- ArticleCard
- CertificationCard
- TechnologyGroup
- ContactSection
- Footer

Avoid creating duplicate components.

Use shared design tokens.

Do not refactor business logic as part of the visual redesign.

# 19. IMPLEMENTATION WORKFLOW

Implementation must follow these stages.

## Stage 1 — Audit

- Inspect repository.
- Understand architecture.
- Record existing content.
- Record functionality.
- Capture baseline screenshots.
- Create audit documents.

No source-code modifications.

## Stage 2 — Design proposal

- Define design tokens.
- Define typography.
- Define responsive grid.
- Define navigation.
- Define component styles.
- Create representative wireframes.

Document all decisions.

## Stage 3 — Approval checkpoint

Present:

- Audit summary.
- Proposed design.
- Content preservation report.
- Files expected to change.
- Dependencies expected to change.
- Identified risks.

Do not begin implementation until the user approves the design proposal.

## Stage 4 — Implementation

Implement in small, reviewable increments.

Recommended order:

1. Design tokens and global styling.
2. Header and navigation.
3. Hero.
4. Expertise.
5. Featured products.
6. Open-source and AI skills.
7. Professional experience.
8. Remaining sections.
9. Footer.
10. Responsive refinements.

Keep changes limited to presentation-related files.

## Stage 5 — Testing

Run existing project tests and appropriate additional checks.

Validate:

- Build succeeds.
- Existing routes work.
- All existing links work.
- Content is unchanged.
- Existing API integrations work.
- Existing interactions work.
- Responsive layouts work.
- Accessibility checks pass.
- No browser console errors.
- No unexpected network requests.
- No broken images.

## Stage 6 — Final comparison

Compare the original and redesigned website.

Produce:

- Before/after screenshots.
- Content preservation report.
- Functional regression report.
- Accessibility report.
- Performance report.
- Changed-file inventory.
- Known limitations.

# 20. CHANGE CONTROL AND RISK MANAGEMENT

Classify modifications:

**LOW RISK**
- CSS adjustments.
- Typography.
- Spacing.
- Color tokens.
- Borders and shadows.

**MEDIUM RISK**
- Component restructuring.
- Navigation presentation.
- Responsive behavior.
- Animation implementation.

**HIGH RISK**
- Routing changes.
- API changes.
- Data transformations.
- Dependency replacement.
- State management changes.
- Database modifications.

HIGH-RISK changes are prohibited under this project scope, except the items the owner approved in "Owner-approved change: React Native rewrite" at the end of this file.

If an unavoidable issue requires a high-risk modification, STOP and obtain explicit approval.

Do not silently introduce dependencies.

Do not execute destructive commands.

Do not overwrite existing user work.

Maintain a clean, reviewable Git diff.

# 21. DOCUMENTATION REQUIREMENTS

Maintain the following project documentation:

docs/redesign/

- 01-current-state-audit.md
- 02-content-preservation-inventory.md
- 03-existing-functionality-inventory.md
- 04-current-design-assessment.md
- 05-redesign-proposal.md
- 06-risk-assessment.md
- 07-design-system.md
- 08-component-architecture.md
- 09-implementation-log.md
- 10-testing-report.md
- 11-content-integrity-report.md
- 12-release-notes.md
- 13-rollback-instructions.md

Every implementation phase must update its documentation.

Document:

- What changed.
- Why it changed.
- Files affected.
- Dependencies affected.
- Tests performed.
- Known issues.
- Rollback procedure.

# 22. DEFINITION OF DONE

The redesign is complete only when:

[ ] Existing content remains unchanged.

[ ] All existing sections remain accessible.

[ ] All existing external links remain functional.

[ ] All original routes remain functional.

[ ] All original integrations remain operational.

[ ] No database changes were introduced.

[ ] No API contract changes were introduced.

[ ] No unauthorized dependencies were added.

[ ] Desktop layout is validated.

[ ] Tablet layout is validated.

[ ] Mobile layout is validated.

[ ] Keyboard accessibility is validated.

[ ] Reduced-motion support is validated.

[ ] No critical console errors remain.

[ ] Performance has been evaluated.

[ ] Screenshots have been captured.

[ ] Documentation has been completed.

[ ] Rollback instructions are available.

# 23. FINAL INSTRUCTION TO CLAUDE

Act as a senior product designer, frontend architect, accessibility specialist and quality engineer.

Your task is to improve the visual quality and user experience of kamalesh.dev without changing its underlying information or functionality.

Prioritize preservation, consistency, usability, maintainability and performance.

Do not assume the existing implementation is incorrect.

Do not rebuild what already works.

Do not rewrite content to make it sound better.

Do not remove features to simplify implementation.

Do not make irreversible changes.

First audit the entire existing website and repository.

Then present the redesign proposal and wait for approval.

Only after approval should you implement the redesign.

**The final result should look like a premium, modern engineering and applied-AI portfolio while retaining 100% of the original website's information and intended functionality.**
---

## Visual design (Indigo Aurora, 2026)

- `DESIGN_SYSTEM.md` is the authoritative visual specification. Where this file and `DESIGN_SYSTEM.md` disagree on colour, typography or theme, follow `DESIGN_SYSTEM.md`.
- Colours and spacing come from the tokens at the top of `styles.css` (`--color-*`, `--space-*`). Do not hardcode colours in component rules; add a token instead.
- Light is the default theme. The visitor can switch to dark; the choice is stored in `localStorage` under `theme`. Nothing else is stored or sent.
- The existing fonts (Courier Prime and Newsreader) are kept. Do not add font services without approval.
- Keep every text item, link, anchor ID and data loader intact when changing presentation.

---

## Owner-approved change: React Native rewrite (2026-12-25)

The owner of this file approved a rewrite of the site in React Native, and approved the route additions listed below. This section overrides the "no framework replacement", "no routing changes" and "HIGH RISK prohibited" rules above, for this scope only.

**Still in force:**
- All existing text, links, anchors, data loaders (`projects.json`, GitHub API, dev.to API), theme behaviour (`localStorage` key `theme`) and the Indigo Aurora design are preserved.
- Existing routes stay. `/` remains the homepage. New routes are additions, not replacements.
- Every page must be crawlable without JavaScript: prerendered HTML, unique `<title>`, description and canonical, listed in `sitemap.xml`. A client-only React Native web bundle does not meet this.
- The Content-Security-Policy, the SEO head tags and the JSON-LD are kept in sync with any change, and the existing SEO docs under `docs/seo/` are updated.
- Dependencies are added only as part of this rewrite and each one is listed in the rewrite's changelog.

**Route priority (new pages, in build order):**
1. `/about`: existing About section text.
2. `/contact`: existing contact links and email.
3. `/writing`: existing writing list (dev.to feed, with static fallback).
4. `/forward-deployed-engineer`: only when there is enough existing text to avoid a thin page.
5. `/enterprise-ai`: only when there is enough existing text to avoid a thin page.
6. `/local-first-ai`: only when there is enough existing text to avoid a thin page.

Project pages and article pages are not in scope yet. Analytics is not added. IndexNow is kept.

**Stack and build decisions still need approval** before scaffolding: the framework layer (React Native with web target), the static export step, and how the GitHub Pages deploy changes.

## Owner-approved change: remove the "About me" heading (2026-12-25)

The owner approved removing the visible "About me" heading from the About section on `/`. Nothing else in that section changes: the lede, body, two columns, facts row and portrait keep their existing text. This is the approved removal of existing site text under this file, together with the "Scroll ↓" cue below.

## Owner-approved change: remove the "Scroll ↓" cue (2026-12-25)

The owner approved removing the "Scroll ↓" link from the hero on `/`. The `#intro` anchor target stays in place, so existing links to it keep working.
