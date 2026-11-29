# Design system

The **Coastal Realism Revision 1.2** Hero and Ocean Signature branding extend **Data Foundry Review 09**. The existing v8.1.1 and Experience refinements govern the rest of the site. This document describes the current CSS and interaction contract; it is not a redesign brief.

## Palette and tokens

Edit semantic variables in `src/styles/tokens.css` rather than scattering component colors.

| Role | Dark | Light |
| --- | --- | --- |
| Background | `#111d22` | `#f3f1e9` |
| Main text | `#f1f4eb` | `#1c3033` |
| Secondary text | `#aab9b9` | `#4f6465` |
| Accent | `#ffa67a` | `#aa482c` |
| Subtle border | `#3a4e52` | `#becbc5` |

The token file also defines panels/surfaces, lime interaction color, card borders and contained Weather/Tiki palettes. The page background is continuous across Home sections. Project illustrations use contained palettes, not whole-section theme changes. Panel radius is **2px** (`--radius-panel`), control radius **4px** (`--radius-control`); preserve these conventions.

## Type and layout

The font stack is Inter, Instrument Sans, Segoe UI, Arial, sans-serif; these are names/fallbacks, not downloaded fonts. Italic display emphasis uses Georgia/Times New Roman. Mono is for technical labels and metadata. Base body text is 16px/1.6; detailed reading copy has a longer line-height. Headings use the existing tight tracking and responsive sizes. Do not replace the type scale or depend on one machine having Inter installed.

`base.css` sets a 1440px maximum container and responsive gutters. `home.css` uses the editorial 5:7 split for section introductions/content. The professional introduction and Foundry use a 2:3 split with a smaller introduction heading. At 850px and below Home splits stack and the mobile menu replaces desktop navigation. At 620px and below the Hero/Foundry become more compact, tool groups stack, and project illustrations reflow. Other concern styles include 365px, 850px and 1100px adaptations; inspect the actual rule that owns the affected surface rather than applying one universal breakpoint.

Home follows the Coastal Hero, professional introduction with Foundry, Work, Experience, Research, About and Contact sequence. Two project previews link directly to their case studies. Experience stays a grouped timeline: Bosch has one role, SGOD two. Company, role, period and plain internship status remain distinct. Research stays an editorial list with four stable IDs and original paper titles. Education shows the degree, institution, exact expected range and GPA without inventing proficiency/achievement graphics.

## Coastal Hero and header

The scene fills the viewport width beneath the shared Header on Home. The Hero uses the available viewport height, reserves room for the overlaid Header once, and grows in normal flow when its content needs more space. The cards sit near the foot of the scene with room for their focus outlines. Use the approved responsive WebPs, fixed name lettering, separate orbit and Ocean Signature SVGs. Keep the accessible Unicode H1 and visible text fallback. The light wordmark is used over scenery in both themes, and the wordmark follows the theme on plain surfaces.

Rounded controls, cyan accents, scenic scrims and Liquid Glass are scoped exceptions within the Hero and scenic Header. Keep blur fallbacks readable and leave the name and logo free of panels. Experience and Projects are equal navigation cards, ordered Experience first, with only a leading icon, title and trailing arrow. The scene blends into the active theme's background over a short edge. The professional introduction and Foundry use the ordinary content surfaces.

## Foundry and technical illustrations

The four Foundry stages remain the primary interaction. Desktop uses four stage tiles; phones use a compact 2×2 layout. Mode/run/reset, comparison, progress and status stay in document flow. Stage inspection or the native disclosure reveals sample records; reset/mode changes close it. The visible sample label and real fixture-derived counts/totals must stay accurate. ELT loads raw records, ETL loads cleaned records. Do not replace the working model with animated labels.

Weather/Tiki diagrams are distinct, localized and explicitly illustrative. Phone annotations are generally 11px; commit guidance is 12px. Tiki row status reflows below URLs. Preserve forecast and synthetic-data caveats. Employer figures use theme tokens and semantic source/service/output structures: Bosch Medallion/preparation/reporting, SGOD collection/storage/replay, Backend application core and integrations. These are conceptual workflows, not screenshots of private systems.

## Motion and access

- Motion handles section reveals, route transitions and Foundry stage-order positioning. CSS handles small hover/focus cues. Keep meaningful motion and existing durations; add no animation runtime without an approved need.
- `useReducedMotion` disables/shortens nonessential Motion effects and accelerates the Foundry timer. `responsive.css` also shortens CSS animations/transitions and removes smooth scrolling under reduced motion. `foundry.css` removes the active-stage lift.
- Intro has three greeting lines, character typing, Skip/Escape and session behavior. Full text is displayed under reduced motion. Do not add replacement slogans or a fourth line.
- Buttons/links/disclosures need names, visible focus and touch-usable targets. Header/mode/run/reset controls are at least 44px high; mobile stage buttons have a 96px minimum. Do not assume every inline link must be a button-sized box.
- Preserve skip navigation, lazy-route heading focus, section-heading focus, contextual return links, menu Escape/focus return and readable non-hover states. Touch visitors must receive the content without hovering.
- Semantic contrast regressions are checked in `tests/theme-contrast.test.mjs`; this does not certify every pixel/state or a full WCAG audit. Follow the [manual QA checklist](RUNBOOK.md#manual-browser-qa).

## Assets and constraints

`public/social-preview.png` is the approved static 1200×630 coastal image shared by all hash routes. `docs/assets/social-preview.svg` is the historical Foundry artwork.

Outside the scoped coastal treatment, avoid decorative gradients and glass. Across the site, avoid decorative em dashes, gratuitous badges/cards, fake live metrics, filler slogans, duplicated dashboard composition, oversized clipped text or unsupported claims. Do not invent private employer interfaces, reviews, performance numbers or paper titles. Official titles and approved brief choices take precedence over generic design-skill warnings. Historical rationale/measurements are in [Archive](Archive/), not current layout requirements.
