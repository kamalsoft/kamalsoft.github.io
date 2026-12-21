# 08 Component architecture

The site is static HTML, CSS and one script. The redesign uses CSS classes on the existing markup. No new JavaScript components and no framework.

| CLAUDE.md component | Implemented as |
|---|---|
| Header, Navigation | `header.site-header`, `nav.inline-nav` with two `details.nav-group` disclosures |
| MobileNavigation | Existing drawer (`#menu`), unchanged |
| HeroSection | `section.hero`, unchanged structure |
| SectionHeading | `.section-head` (unchanged) |
| CapabilityCard | `.index-list.card-grid` in the "What I do" section (layout not yet changed, see implementation log) |
| FeaturedProjectCard | `#work` list with `card-grid cols-2` |
| OpenSourceCard | `#grid` cards from `app.js`, unchanged |
| SkillCard | `#skills` list with `card-grid cols-2` |
| ExperienceTimeline | `#experience` list with `card-grid cols-3` and a collapsed group |
| ArticleCard | `#articles` loader list, unchanged; LinkedIn list collapsed |
| CertificationCard | `#certifications` list with `card-grid cols-3 compact` |
| TechnologyGroup | `#stack` chips, unchanged |
| ContactSection, Footer | Unchanged |

Duplicate components: none. The card look is one set of rules shared by all card lists.
