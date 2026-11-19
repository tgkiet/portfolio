# v8.1 selective refinement

> Historical record of an earlier revision. Its results, paths and limitations describe that revision; do not use its setup or release instructions as current guidance. Start with the [current README](../../README.md) and [Runbook](../RUNBOOK.md).

Branch: `feature/v8.1-design-polish`. This pass refines the existing design and leaves changes uncommitted. No merge or dependency change is part of this pass.

## Comparison with main

An isolated archive of `main` was built with the existing installed dependencies and inspected in Chrome alongside the feature branch. Home, Selected Work, Experience, Research, About and Contact were captured before editing.

A structural comparison verified that the EN/VI `hero`, `work`, `experience`, `research`, `about`, `contact`, `notes` and `intro` content records match `main` exactly. The profile, experience, research, notes and toolkit content files have no diff against `main`. Every original Weather/Tiki content field is preserved, including the original decision entries, caveats, statistics and repository link. The v8.1 additions remain: three Weather trade-off explanations and one Tiki replay/commit explanation in each language. They describe the documented mechanisms and do not add achievements or operational metrics.

No factual content restoration was necessary. Intentional UI-copy changes are limited to Foundry controls/feedback, localized navigation/detail labels and illustration captions.

## Kept, restored and removed

| Area | Decision |
|---|---|
| Hero | Restore the v8 desktop type scale and tracking; keep approved copy, colors, improved container width and v8.1 spacing; top-align the columns so opening records does not recenter the Hero copy |
| Foundry | Restore visual four-stage emphasis, with five source records, three clean records and two grouped results tied to the working sample model |
| Sample data | Keep ELT/ETL semantics and real sample processing; hide the table initially, reveal it through stage inspection or native disclosure, close it on reset/mode change |
| Feedback | Keep timer cleanup, reset/cancel and accelerated reduced-motion execution; add native progress and short status feedback; animate stage reorder only when motion is permitted |
| Microcopy | Replace the long disclaimer with “Sample data” / “Dữ liệu minh họa”; replace invented workspace branding with localized data categories and a short illustration caption |
| Header | Keep `kiet.`, consistent alignment, About and Notes, translated controls, Escape handling and focus return; add Work/Experience detail-route active states |
| Projects | Keep distinct Weather and Tiki compositions, palettes, facts and direct case links; remove a decorative Telegram rule and global saturation hover |
| Experience | Keep Bosch and both SGOD roles correctly grouped; allow company/date headers to wrap, align their baselines and regularize role spacing |
| Research | Keep the editorial grid, paper titles, evidence links and continuous background; adjust row rhythm and link hit areas; remove hover padding that reflowed text |
| About | Keep degree, institution, GPA, expected graduation and four technology groupings; remove the unrelated database icon and decorative group numbers |
| Contact | Keep typography and actual links; reduce top/bottom/footer spacing and repeated arrow ornaments |
| Details and Notes | Keep technical substance, section jumps, route focus and contextual return links; bound prose measure and carry keyboard hover cues through to focus |
| Corners | Shared `--radius-panel: 2px` and `--radius-control: 4px`; panels/artwork remain predominantly square and controls use subtle rounding |

## Files touched in this refinement

- Foundry: `src/features/home/Foundry.tsx`, `src/styles/foundry.css`, `src/content/ui.ts`.
- Header: `src/components/layout/Header.tsx`, `src/styles/header.css`.
- Home sections: `src/features/home/AboutSection.tsx`, `src/features/home/ContactSection.tsx`, `src/styles/home.css`, `src/styles/hero.css`.
- Artwork/detail styling: `src/features/projects/Artwork.tsx`, `src/styles/projects.css`, `src/styles/detail.css`.
- Shared tokens/focus: `src/styles/tokens.css`, `src/styles/base.css`.
- Documentation: this report, README, design system and the QA/v8.1 report pointers.

Existing v8.1 changes remain in the working tree. The list above describes this refinement, while `git diff main` includes the complete branch changes.

## Verification

- `npm run check:all`: content validation, all four native test files, TypeScript and the production Vite build pass.
- Structural content preservation checks against `main` pass for both languages.
- Browser disclosure checks reproduced the always-visible-table problem before editing and pass after refinement: initial table hidden, stage click opens data, reset closes data.
- Chrome production matrix: 264 layouts across EN/VI and dark/light; includes 320, 390, 768, 1440, 1650 and 1920px plus breakpoint-edge widths. Home, Weather, Tiki, three Experience pages, Notes index, three articles and the fallback route are covered.
- No document overflow, offscreen content, header overlap, navigation misalignment, page errors or console errors in the tested flows.
- ELT loads five raw records; ETL loads three clean records. Both produce two city totals and preserve the 365,000 VND sample total. Tests exercise run/replay, cancellation by mode change, reset, progress endpoints and unmount during processing.
- Keyboard/native disclosure, focus visibility, route/section focus, Weather stage selection, contextual returns, language/theme retaining route, mobile Escape/focus return, Back/Forward and the once-per-session intro are verified.
- Computed panel, artwork and interactive-control radii match 2px/4px.
- Expanded-inspector heights are measured across four stages, both modes, six requested widths and both languages/themes; all 48 combinations keep the inspector height stable across four stages. Opening records also leaves the Hero copy in place.
- Desktop/mobile screenshots for every Home section and representative detail pages were inspected against the original direction.

## Skills and remaining limits

Ponytail and UI UX Pro Max are installed and used. UI UX Pro Max's targeted disclosure/React-motion searches did not return relevant matches; its local progressive-disclosure, reduced-motion, focus and meaningful-motion reference rules guided the implementation. Taste and Impeccable are not installed; their commands were not executed. Existing frontend, test-first and review guidance was also used.

Verification uses real Chrome with emulated viewports and motion preferences. Physical devices, Safari/Firefox, a complete assistive-technology session, field performance and the published GitHub Pages deployment remain unverified. No Lighthouse or field Web Vitals score is claimed.
