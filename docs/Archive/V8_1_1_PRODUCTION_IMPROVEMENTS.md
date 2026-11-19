# Portfolio v8.1.1: scoped production improvements

> Historical record of an earlier revision. Its results, paths and limitations describe that revision; do not use its setup or release instructions as current guidance. Start with the [current README](../../README.md) and [Runbook](../RUNBOOK.md).

The approved v8.1 Data Foundry Review 09 composition and factual content are preserved. This implementation addresses the four P2 items in `LIVE_AUDIT_2026_11_17.md`. No commit, push, merge or deployment was performed.

## Changes

- Removed the last Introduction line in EN and VI, with no replacement. Its characters and pauses disappear from the existing joined typing sequence. The reserved heading space now represents three lines rather than the old fixed minimum. Skip, Escape, character typing, focus restoration, reduced motion and session storage behavior remain.
- At widths up to 620px, reduced Hero padding, metadata/action spacing and Foundry gaps. Stage tiles remain visible in a compact 2×2 composition with their graphic, order, label and real sample count. Every stage button remains 96px tall and mode/run/reset controls remain at least 44px tall. Existing native details and stage inspection provide progressive disclosure; no essential content is hidden and no extra state or mobile-only component was added.
- Raised phone illustration annotations from 9–10px to 11px, and commit guidance to 12px. Tiki status labels reflow below sample URLs instead of competing for horizontal space. Both distinctive palettes, synthetic-data labels and forecast caveats remain.
- Added the original 1200×630 `social-preview.png`, authored as typography and pipeline geometry from the existing identity. The editable SVG is retained. Added absolute homepage OG image URL/type/dimensions/alt and Twitter large-image-card metadata. Hash routing is unchanged; all routes share the homepage social preview.
- Updated version metadata to 8.1.1. No dependency versions or architecture changed.

## Before and after

Measured against a copy of the unmodified v8.1 production bundle, served alongside the new build in Chrome 157.0.8103.78. Values below are document Y coordinates for `#work` with the inspector closed and intro dismissed. Dark and Light produced the same positions.

| Viewport width | Language | v8.1 | v8.1.1 | Reduction |
| --- | --- | ---: | ---: | ---: |
| 320px | EN | 1588.72px | 1317.41px | 271.31px (17.1%) |
| 320px | VI | 1547.75px | 1332.44px | 215.31px (13.9%) |
| 390px | EN | 1318.55px | 1107.23px | 211.31px (16.0%) |
| 390px | VI | 1378.55px | 1107.23px | 271.31px (19.7%) |

The section position remains unchanged at 768, 1440 and 1920px in both languages/themes. EN/dark Hero screenshots at 1440 and 1920px are byte-identical before/after. These measurements are evidence, not fixed-height targets.

| Introduction timing | EN | VI |
| --- | ---: | ---: |
| Original four-line timer schedule | 5.268s | 6.386s |
| Removed closing line, original timing | 4.234s | 4.965s |
| Final three-line timer schedule | 3.158s | 3.770s |
| Observed final normal-motion duration | 3.198s | 3.811s |
| Observed final reduced-motion duration | 1.084s | 1.077s |

Normal timing changed from 43ms per ordinary character / 260ms per newline / 200ms per punctuation / 1050ms final hold to 36 / 180 / 140 / 650ms, respectively. Reduced-motion behavior retains its 1050ms full-text hold. Browser observations include startup/scheduling overhead, while schedules sum the actual callbacks, including the pause after the last typed character.

## Validation completed

- `npm run check:all`: content validation, all four native test files, TypeScript and Vite production build pass. New regression assertion first failed with the original closing lines; it passes after removal. The content validator now requires three greeting lines. Added PNG signature/dimension and homepage social metadata checks.
- Production bundle: initial JS 412.24kB / 133.11kB gzip; CSS 36.80kB / 8.33kB gzip. These are build sizes, not Web Vitals measurements.
- Home matrix: 320, 390, 768, 1440 and 1920px × EN/VI × Dark/Light × normal/reduced motion (40 combinations). No document horizontal overflow or artwork descendants escaping the containing illustration in these checks.
- Weather and Tiki detail matrix: the same five widths × both languages × both themes × both motion preferences × two pages (80 combinations). No document/illustration horizontal overflow; route heading focus is correct.
- Additional breakpoint checks at 365, 366, 620, 621, 767, 850 and 851px in both languages.
- Interaction checks at 390px across both languages/themes/motion preferences: ELT/ETL order; five raw ELT load records versus three validated ETL load records; completion/progress; two grouped output rows and 365,000 VND; reset; cancellation by mode change; stage disclosure; menu open/Escape/focus return; project navigation; route retention when preferences change.
- Additional checks at 320/390px across both languages/themes: skip-link Tab/Enter; all four inspectors opening without overflow; reset while running followed by waiting beyond a stage timer; menu section jumps landing at approximately the intended 88px offset; full Introduction screenshots. Intro automatic completion, Skip, Escape, focus return and non-replay on reload were exercised in both languages and motion modes.
- Unmount while running tested by navigating to a project. Bosch, both SGOD roles, Notes index and all three Notes articles received a mobile route smoke check.
- The PNG was decoded in Chrome from the freshly built local site: HTTP 200, `image/png`, 1200×630. Inspected the OG image, complete and partial Introduction, mobile Hero, expanded inspector and Weather/Tiki screenshots, including EN/VI and both themes.
- No uncaught runtime exceptions in the recorded browser runs. `git diff --check` passes.

Temporary browser QA screenshots and raw JSON were removed before committing. The measurements and validation summary above remain as the historical QA record. The permanent [social preview](../../public/social-preview.png) and [editable SVG source](../assets/social-preview.svg) are retained.

## Changed files

Application, assets, tests and documentation:

- `README.md`
- `docs/DESIGN_SYSTEM.md`
- `docs/V8_1_1_PRODUCTION_IMPROVEMENTS.md`
- `docs/assets/social-preview.svg`
- `index.html`
- `package.json`
- `package-lock.json` (root version metadata only)
- `public/social-preview.png`
- `scripts/validate-content.mjs`
- `src/components/layout/Intro.tsx`
- `src/content/ui.ts` (only Introduction line arrays)
- `src/styles/foundry.css`
- `src/styles/intro.css`
- `src/styles/projects.css`
- `src/styles/responsive.css`
- `tests/content.test.mjs`

The audit document was already untracked before this work and was not changed. Project, experience, research, education, notes and toolkit content modules have no changes.

## Workflow and remaining limits

Ponytail guided reuse of native details, current timer/state ownership, responsive CSS and installed tooling. Taste visual inspection and the Impeccable adapt/polish/craft references were applied within the explicitly approved baseline; no palette dealing, layout replacement, arbitrary section-height rule or removal of factual captions was applied. The Impeccable context engine was unavailable in this session as recorded in the production audit; project documents supplied context. UI UX Pro Max's disclosure queries did not return a verified relevant match; its general responsive, touch-target and accessibility guidance was used as fallback.

The requested interaction and viewport coverage used local headless Chrome, direct CDP pointer/key input, emulated viewport sizes and motion preferences. A purpose-built temporary harness was used for these checks; no browser dependency was added to the project. Screenshots prove layout, not physical touch-device behavior. No Safari/Firefox, physical device, full screen-reader session, Lighthouse, field vitals or social-platform cache rendering is claimed. A generic Taste gate pass is not claimed.

The production URL **https://trangiakiet.pages.dev/social-preview.png remains pending verification after the user deploys**. Local build accessibility is verified; production accessibility cannot be verified for an asset that has deliberately not been deployed. After deployment, confirm HTTP 200 with `Content-Type: image/png` (rather than an HTML fallback), actual 1200×630 decoding, and refresh the desired social platform's preview cache. No route-specific previews are claimed.

## QA artifact policy

Store future browser QA screenshots and temporary JSON under `/tmp` by default. Inspect only representative images for each affected state, language, theme and breakpoint. Generated `artifacts/` output is ignored by Git; retain useful measurements in documentation instead of linking to temporary files.

## Social preview refinement

Replaced the evenly sized pipeline boxes with an editorial composition: prominent name in Arial and Georgia italic, a conceptual flow from scattered peach records through teal loading shapes to aligned lime structures and analytical output. The original palette and four ELT stages remain; there are no measured values or additional claims. Inspected the final 1200×630 PNG and a 360×189 thumbnail. Editable SVG and production PNG retain their original paths; review images stay in `/tmp`.
