# Design system

**Coastal Engineering** pairs the approved Cover and dark palette with Data Foundry Review 09, including the v8.1.1 layout and Experience refinements.

## Palette and tokens

Edit semantic variables in `src/styles/tokens.css` rather than scattering component colors.

| Role | Dark | Light |
| --- | --- | --- |
| Background · `--bg` | `#182d3b` | `#f3f1e9` |
| Main text · `--ink` | `#f0f5f6` | `#1c3033` |
| Lead prose · `--secondary` | `#bed0db` | `--muted` |
| Muted text · `--muted` | `#a3b8c6` | `#4f6465` |
| Sunset/action · `--accent` | `#f3ae8b` | `#aa482c` |
| Cool accent · `--seafoam` | `#acd9df` | Existing warm/green accents |
| Subtle rule · `--line` | `#3b5365` | `#becbc5` |
| Card outline · `--card-line` | `#506778` | `#a4b7ac` |
| Control outline · `--control-line` | `#8298a8` | Existing line/card outline |
| Raised panel · `--panel` | `#223b4b` | `#e8e9df` |
| Alternate surface · `--surface` | `#2a4454` | `#e2e8df` |
| Recessed tray · `--recessed` | `#142633` | `--bg` |
| Hero ambience · `--hero-ambient` | `#2e4d65` | — |

The Header, Cover boundary and browser theme color match the canvas. A single static `--hero-ambient` light fades within the dark Home Hero, and the lower sections use the flat canvas. The cool accent marks section labels, current navigation and the Foundry heading. Foundry progress, selection and completion retain functional green. Weather and Tiki retain their contained illustration palettes. Preserve the **2px** panel and **4px** control radii.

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
- A Gentle Arrival begins with a three-line greeting over softly blurred coastal artwork. At 390px and below, the greeting uses more of the Cover width to fit the Vietnamese copy. The scene clears as the greeting gives way to the approved Trần Gia Kiệt lettering, orbit and Data Engineer role. The exploration button is transparent and stays available throughout. Cover and Header share the Ocean Signature size and gutters. The Cover's lower edge blends into the active `--bg` token.
- The welcome cadence adapts to the greeting length. Current copy uses 50ms per English grapheme or 33ms per Vietnamese grapheme, with 270ms between lines and a 530ms completed hold. During the one-second reveal the greeting and caret fade over 400ms. The name starts at 400ms and the role at 530ms while the scenery clears.
- The Cover uses a `100svh` minimum and grows on short or zoomed screens. Preserve the original Homepage H1 and the single mounted Foundry while scrolling. Exploration and skip move focus on activation. Reduced motion shows the settled Cover immediately and uses instant entry.
- Buttons/links/disclosures need names, visible focus and touch-usable targets. Header/mode/run/reset controls are at least 44px high; mobile stage buttons have a 96px minimum. Do not assume every inline link must be a button-sized box.
- Preserve skip navigation, lazy-route heading focus, section-heading focus, contextual return links, menu Escape/focus return and readable non-hover states. Touch visitors must receive the content without hovering.
- Semantic contrast regressions are checked in `tests/theme-contrast.test.mjs`; this does not certify every pixel/state or a full WCAG audit. Follow the [manual QA checklist](RUNBOOK.md#manual-browser-qa).

## Assets and constraints

The Cover uses the approved V2 sunrise scene with its landscape and portrait exports. A scene-wide tint sits over the welcome blur. A shallow upper-sky gradient on the sharp image clears before the sun and reflection. The name, orbit and role move together toward the blue sky when the viewport has enough height. The portrait crop also lifts the greeting. The role centers under the visible lettering and clears the orbit glint on narrow phones. The greeting uses warm white, the name uses its ivory SVG, and the role uses light cyan. The transparent Explore control sits near the safe lower edge of the full-width fade, using warm white in dark mode and the existing dark ink in light mode. Its reserved layout space and two-tone keyboard focus ring are preserved. Greeting and identity contrast varies with the clouds in each crop.

`public/social-preview.png` is the 1200×630 V2 composition shared by all hash routes. Its editable layout is in the local design kit. `docs/assets/social-preview.svg` remains the historical Data Foundry source. The four runtime branding SVGs and favicon are the approved Revision 1.2 marks. See the [editing workflow](EDITING_GUIDE.md#coastal-artwork-and-branding) before replacing any art.

Keep gradients confined to the Cover's scenic contrast and boundary, and the dark Hero ambience. Avoid glass, decorative em dashes, gratuitous badges/cards, fake live metrics, filler slogans, duplicated dashboard composition, oversized clipped text or unsupported claims. Do not invent private employer interfaces, reviews, performance numbers or paper titles. Historical rationale and measurements are in [Archive](Archive/).
