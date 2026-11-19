# Design skill application and audit map

> Historical record of an earlier revision. Its results, paths and limitations describe that revision; do not use its setup or release instructions as current guidance. Start with the [current README](../../README.md) and [Runbook](../RUNBOOK.md).

Source skills were **read and their applicable principles applied**. This project does not bundle their repositories, scripts or claim that their CLI launchers ran successfully. Install into Codex when you want those exact commands in your local environment.

| Skill | Source | Applied in v8 | Verification |
|---|---|---|---|
| Taste Skill | [Leonxlnx/taste-skill](https://github.com/Leonxlnx/taste-skill) | Preserve a specific editorial art direction; reject generic cards, filler slogans, fake metrics and random effects | Review 09 design baseline, visuals, content lint |
| UI UX Pro Max | [nextlevelbuilder/ui-ux-pro-max-skill](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) | Hierarchy, token discipline, mobile usability, bilingual layout, purpose-built UX flow | Two locale checks, responsive static renders, manual QA runbook |
| Impeccable | [pbakaus/impeccable](https://github.com/pbakaus/impeccable) | Shape, critique, animate, adapt, harden: local state, route error fallback, focus states, reduced motion, readable content | Component split, static visual scan, feature audit |
| Ponytail | [DietrichGebert/ponytail](https://github.com/DietrichGebert/ponytail) | Minimum code needed, reuse React and existing Motion/Lucide, no new backend/state manager/UI kit/animation dependency | Dependency review, architecture scope and YAGNI review |

## Specific anti-slop checks

1. No decorative em-dashes or slash-separated marketing headings; official paper titles remain unmodified.
2. Research has the same base surface as the rest of the page.
3. 2027 is secondary metadata, not a hero metric.
4. Employer is displayed as **Bosch**, and SGOD positions share one employer timeline.
5. No KPI or live telemetry is manufactured in project previews.
6. Weather 52 points are query coordinates and PM2.5 remains described as modeled forecast data.
7. Foundry is interactive but not the same pipeline as Weather or Tiki.
8. Secondary routes are lazy loaded; interactions preserve accessibility and reduced-motion behavior.

## Further verification in a connected environment

Run `npm run check:all`, the published preview and an actual browser review using Impeccable `/impeccable critique`, `/impeccable audit`, `/impeccable adapt` and `/impeccable polish` if those tools are installed. Fix findings using source-level changes and recheck. Do not claim Lighthouse numbers without a measured report.

## v8.1 installed-skill verification

Ponytail, UI UX Pro Max, frontend-ui-engineering, test-driven-development and code-review-and-quality were available in the implementation environment. Taste and Impeccable were not installed, so no execution of their dedicated commands is claimed. The existing visual contract and relevant installed-skill guidance were used. See [v8.1 verification](V8_1_POLISH.md) for the running production-browser checks that supersede the original static packaging checks.
