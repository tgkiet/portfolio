# Production audit: trangiakiet.pages.dev

> Historical record of an earlier revision. Its results, paths and limitations describe that revision; do not use its setup or release instructions as current guidance. Start with the [current README](../../README.md) and [Runbook](../RUNBOOK.md).

Target: https://trangiakiet.pages.dev/ · Date: 2026-11-17

## Verdict and evidence

The inspected implementation is coherent with Data Foundry Review 09. No blocking defect was observed in the tested scope. This is a partial production audit, not full accessibility certification or release sign-off. Four P2 improvements are recorded below; no verified P0/P1 finding.

| Dimension | Assessment |
| --- | --- |
| Accessibility | Source has named controls, skip link, focus management and reduced-motion paths; full runtime keyboard/screen-reader audit remains unverified. |
| Performance | Local build succeeds; initial JS is 412.30 kB / 133.14 kB gzip. No Lighthouse or field measurements taken. |
| Theming | Semantic theme tokens and preference persistence present; live light-theme switching not exercised. |
| Responsive | Live Home screenshots at 1440, 1024, 768, 390 and 320px; no document horizontal overflow reported. Weather inspected at 390px. |
| Implementation integrity | Production JS, CSS and CV SHA-256 match the freshly built local files. EN/VI content and core claim checks pass. |

No numeric health score is assigned because the runtime matrix is incomplete.

## Findings

### P2: Intro delays access to professional content

Location: `src/components/layout/Intro.tsx:12`, `src/content/ui.ts`.

The typing schedule totals approximately 5.27 seconds in EN and 6.39 seconds in VI, excluding timer scheduling overhead. A first-session full-screen introduction adds friction for visitors scanning work quickly. Skip and Escape exist, and reduced motion uses 1.05 seconds. Keep the once-per-session contract, but shorten the greeting or timing so the portfolio becomes available sooner. Applies to both languages and all viewport sizes. Suggested action: `$impeccable onboard`.

### P2: Mobile hero postpones Selected Work

Location: `src/features/home/Hero.tsx`, `src/styles/hero.css`, `src/styles/responsive.css`.

On live EN/dark Home, Selected Work starts at approximately y=1319px at 390×844 and y=1589px at 320×844. Copy, metadata and the entire stacked Foundry precede the first real project. The primary work-jump CTA is visible, so this is a scanning cost rather than a broken flow. Consider a more compact mobile Foundry with optional inspection while preserving four-stage meaning and existing content. Recheck longer VI labels, inspector expansion, and 44px controls. Suggested action: `$impeccable adapt`.

### P2: Illustration annotations are difficult to read on phones

Location: `src/styles/projects.css:24-39` and catalog/stream annotations in the same stylesheet.

Several captions, chart labels and technical annotations use 9–10px text. Live mobile screenshots show the main prose is readable but the illustration requires effort to inspect. Increase explanatory labels selectively or simplify the mobile illustration; preserve the forecast/synthetic-data caveats and inspect VI wrapping. Small type alone is not reported as a WCAG failure. Suggested action: `$impeccable typeset`.

### P2: Shared links lack an authored preview image

Location: `index.html:8-10`, `src/app/App.tsx:76-85`.

Production HTML includes OG title, description and type, but no `og:image`. Route changes update the document title only. Consequently there is no authored image for social sharing, and all hash-route responses carry the same initial metadata. Add an absolute production URL for a static preview image and appropriate image metadata. Route-specific social previews would require a separate rendering/routing decision; do not replace the approved hash architecture merely to polish the homepage preview. No specific social platform preview was tested. Suggested action: `$impeccable harden`.

## Positive findings

- Desktop composition, continuous dark background, peach accent and contained project palettes remain consistent with the approved baseline.
- Home screenshots show no obvious text overlap or horizontal clipping at the five tested widths. Weather mobile prose and trade-offs are readable.
- Bosch is named correctly; both SGOD roles remain grouped under SGOD. Weather explicitly distinguishes query coordinates, model forecasts and historical mart size from live metrics.
- Details and Notes have dedicated route implementations. Secondary route bundles are split. Native buttons, details and progress are reused.
- `npm run check:content`, `npm run test` (four test files), `npm run typecheck` and `npm run build` all pass in this audit.
- Production returns HTTP 200. Downloaded JS, CSS and CV match the local production build byte-for-byte.

## Tool results and limitations

The interactive browser host was unavailable. The Impeccable context launcher could not start because its engine/cache was unavailable; the repository context and audit reference were read directly instead. No detector score is claimed.

The Taste layout checker ran against the live site and exited 1 with geometry warnings. Its assumed section-per-screen and column rules do not match the approved editorial 5:7 layout; its nav height was also reported as 0 despite the visible header. These warnings are not treated as verified defects. The mobile hero measurements are retained as UX evidence. No `GATE: PASS` is claimed.

Headless Chrome captured live Home at 1440×900, 1024×768, 768×1024, 390×844 and 320×844, plus the Weather case at 390px with reduced-motion emulation. Screenshot artifacts are under `/tmp/portfolio-audit-shots` and `/tmp/portfolio-weather-390.png`; these are temporary files. Weather's heading outline is the intentional programmatic focus indicator.

Not verified: the complete live EN/VI × light/dark route matrix; Run/reset/cancel and disclosure interactions; menu and browser Back/Forward flows; real keyboard and screen-reader sessions; every external evidence link; Lighthouse/Web Vitals; Safari/Firefox and physical touch devices. Historical QA reports are not counted as new production evidence.

## Recommended actions

1. `$impeccable onboard`: shorten the first-session introduction in EN/VI.
2. `$impeccable adapt`: reduce the mobile path to actual projects.
3. `$impeccable typeset`: improve illustration annotation readability.
4. `$impeccable harden`: add a homepage share image and verify preview behavior.
5. `$impeccable polish`: visually verify changes in both languages/themes, then rerun the audit and required checks.

No application code or deployed content was changed by this audit.
