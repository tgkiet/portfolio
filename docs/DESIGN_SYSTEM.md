# Design system

Approved identity: **Data Foundry Review 09**, with the v8.1.1 and Experience refinements retained. This document describes the current CSS and interaction contract; it is not a redesign brief.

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

`base.css` sets a 1440px maximum container and responsive gutters. `home.css` uses the editorial 5:7 split for section introductions/content; the Hero has its own 46%/54% columns in `hero.css`. At 850px and below Home splits stack and the mobile menu replaces desktop navigation. At 620px and below the Hero/Foundry become more compact, tool groups stack, and project illustrations reflow. Other concern styles include 365px, 850px and 1100px adaptations; inspect the actual rule that owns the affected surface rather than applying one universal breakpoint.

Keep Home concise and section order unchanged. Two project previews link directly to their case studies. Experience stays a grouped timeline: Bosch has one role, SGOD two. Company, role, period and plain internship status remain distinct. Research stays an editorial list with four stable IDs and original paper titles. Education shows the degree, institution, exact expected range and GPA without inventing proficiency/achievement graphics.

## Foundry and technical illustrations

The four Foundry stages remain the primary interaction. Desktop uses four stage tiles; phones use a compact 2×2 layout. Mode/run/reset, comparison, progress and status stay in document flow. Stage inspection or the native disclosure reveals sample records; reset/mode changes close it. The visible sample label and real fixture-derived counts/totals must stay accurate. ELT loads raw records, ETL loads cleaned records. Do not replace the working model with animated labels.

Weather/Tiki diagrams are distinct, localized and explicitly illustrative. Phone annotations are generally 11px; commit guidance is 12px. Tiki row status reflows below URLs. Preserve forecast and synthetic-data caveats. Employer figures use theme tokens and semantic source/service/output structures: Bosch Medallion/preparation/reporting, SGOD collection/storage/replay, Backend application core and integrations. These are conceptual workflows, not screenshots of private systems.

## Motion and access

- Motion handles section reveals, route transitions and Foundry stage-order positioning. CSS handles small hover/focus cues. Keep meaningful motion and existing durations; add no animation runtime without an approved need.
- `useReducedMotion` disables/shortens nonessential Motion effects and accelerates the Foundry timer. `responsive.css` also shortens CSS animations/transitions and removes smooth scrolling under reduced motion. `foundry.css` removes the active-stage lift.
- A Gentle Arrival begins with the original three-line greeting over softly blurred coastal artwork. The scene clears as the greeting gives way to the approved Trần Gia Kiệt lettering, orbit and Data Engineer role. The exploration button is transparent and stays available throughout. Cover and Header share the Ocean Signature size and gutters. The Cover's lower edge blends into the active `--bg` token.
- The Cover uses a `100svh` minimum and grows on short or zoomed screens. Preserve the original Homepage H1 and the single mounted Foundry while scrolling. Exploration and skip move focus on activation. Reduced motion shows the settled Cover immediately and uses instant entry.
- Buttons/links/disclosures need names, visible focus and touch-usable targets. Header/mode/run/reset controls are at least 44px high; mobile stage buttons have a 96px minimum. Do not assume every inline link must be a button-sized box.
- Preserve skip navigation, lazy-route heading focus, section-heading focus, contextual return links, menu Escape/focus return and readable non-hover states. Touch visitors must receive the content without hovering.
- Semantic contrast regressions are checked in `tests/theme-contrast.test.mjs`; this does not certify every pixel/state or a full WCAG audit. Follow the [manual QA checklist](RUNBOOK.md#manual-browser-qa).

## Assets and constraints

`public/social-preview.png` is the approved Revision 1.2 coastal 1200×630 image, shared by hash routes. `docs/assets/social-preview.svg` is preserved as the historical Data Foundry preview source; it no longer generates the current PNG. `public/assets/coastal/` contains only the five approved responsive WebPs and four branding SVGs. The favicon is the approved Ocean Signature. Preserve approved asset bytes; the scenic palette is scoped to Cover, while the Engineering Homepage retains its existing tokens and layout.

No decorative gradients/glass, decorative em dashes, gratuitous badges/cards, fake live metrics, filler slogans, duplicated dashboard composition, oversized clipped text or unsupported claims. Do not invent private employer interfaces, reviews, performance numbers or paper titles. Official titles and approved brief choices take precedence over generic design-skill warnings. Historical rationale/measurements are in [Archive](Archive/), not current layout requirements.
