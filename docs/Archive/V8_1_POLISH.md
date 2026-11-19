# Portfolio v8.1 Design & UX Polish

> Historical record of an earlier revision. Its results, paths and limitations describe that revision; do not use its setup or release instructions as current guidance. Start with the [current README](../../README.md) and [Runbook](../RUNBOOK.md).

For the latest pipeline-first UI refinement and comparison with main, see [the selective refinement report](V8_1_REFINEMENT.md).

Implemented on `feature/v8.1-design-polish`. The Data Foundry Review 09 editorial direction, English/dark defaults, hash routes and verified project facts are preserved.

## Audit and implementation

| Finding | Change |
|---|---|
| Foundry animated labels without showing the data | A five-order synthetic fixture, tested cleaning and aggregation, inspectable stage tables, different ELT/ETL load inputs, run/reset/cancel and explicit completion feedback |
| Floating preview mockups were oversized and could clip | Weather forecast workspace and Tiki collection/consumer workflow, contained in normal layout, translated and theme-aware |
| Desktop composition and tablet project columns needed balance | Restrained Hero typography and spacing; compact Selected Work; single-column project presentation before tablet content is squeezed |
| Route changes did not reliably move focus | Focus waits for the actual lazy page to mount; section jumps focus their headings; project/experience return links restore the relevant section |
| Navigation had inconsistent affordances and untranslated labels | Consistent navigation alignment, 44px tools, About on desktop, Notes current-page state, translated labels and Escape-to-close mobile navigation |
| Stories described mechanisms more clearly than trade-offs | Case contents navigation, Weather source/incremental/resolution decisions, Tiki replay/commit trade-off, readable prose widths and semantic headings |
| Light accent and green text missed 4.5:1 on some surfaces | Small token adjustments within the original palette; automated contrast checks for semantic text and contained artwork surfaces |
| A first in-app visit Home from a direct detail link skipped the intro | First Home visit is recognized after hash navigation; intro is recorded once, closes when leaving Home and restores heading focus after dismissal |

No runtime or development dependency was added. Only application version metadata changed in the regenerated lockfile. The app remains static React/TypeScript with local feature state and lazy detail routes.

## Data and factual boundaries

The Foundry input is synthetic: five rows, one repeated order, one invalid amount, three valid orders, and a preserved 365,000 VND total grouped into two cities. It is a teaching example, independent of Weather, Tiki and employer datasets. The model tests cover invalid amounts, non-mutation, deduplication, grouping, total preservation and ELT/ETL order.

Weather chart trends and Tiki queue rows are labeled illustrations. Weather's 52 coordinates, 32 dbt tests, forecast PM2.5 and historical-mart limitation remain unchanged. SGOD ownership, Bosch, employment dates, education, research titles and evidence remain unchanged. New case-study prose explains trade-offs inherent in the already documented mechanisms; it introduces no throughput, uptime or exactly-once claim.

## Verification

- `npm run check:all`: content checks, four native test files, full TypeScript typecheck and Vite production build pass against installed package declarations.
- Model tests failed before the model existed. An inverted numeric-validation condition was caught by the tests and restored before the final build.
- Contrast tests reproduced the old light-mode failure before the token change and pass for both themes afterward.
- Real installed Chrome exercised the production bundle through `npm run preview`.
- Home matrix: 16 widths (320, 365, 390, 620, 621, 768, 850, 851, 1024, 1100, 1101, 1280, 1440, 1536, 1650, 1920) × EN/VI × dark/light.
- Route matrix: Weather, Tiki, three Experience pages, Notes index, three Notes articles and the fallback page × 320, 390, 768, 1024, 1920 × both languages/themes.
- Total: 264 layout cases; no document overflow, offscreen content, header overlap or misaligned desktop navigation text detected.
- Interactions: ELT/ETL stage order and load inputs, city totals, run/replay/reset, mode switch during processing, unmount during processing, reduced and normal motion, lazy-route focus, keyboard project activation, case-section focus, Weather stage selection, return-to-Work, theme/language retaining route, mobile Escape/focus return, Notes navigation, Back/Forward and once-per-session intro.
- Short desktop: both project previews fit in a 1536×744 CSS viewport after scrolling to Selected Work, approximating available space on a 1920px screen at 125% zoom.
- Screenshots reviewed for desktop/mobile, both themes/languages, Foundry output and project case studies. No browser page or console errors observed in the test flows.

## Skills and limits

Ponytail, UI UX Pro Max, frontend-ui-engineering, test-driven-development and code-review-and-quality were available and used. Taste and Impeccable were not installed; their dedicated commands were not run. The repository's approved design and documented principles guided the polish.

Chrome testing uses emulated viewport sizes and reduced-motion preferences. Physical devices, Safari/Firefox, a full assistive-technology session and published GitHub Pages were not verified. No Lighthouse score or field LCP/INP/CLS claim is made. The site has not been deployed by this task.
