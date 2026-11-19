# Codex workflow and prompts for future refinement

> Historical record of an earlier revision. Its results, paths and limitations describe that revision; do not use its setup or release instructions as current guidance. Start with the [current README](../../README.md) and [Runbook](../RUNBOOK.md).

Codex should read `AGENTS.md`, `docs/ARCHITECTURE.md`, `docs/DESIGN_SYSTEM.md`, `docs/EDITING_GUIDE.md`, `docs/CONTENT_SOURCES.md` and `docs/QA_REPORT.md` and `docs/AUDIT_VERIFICATION.md` before modifying anything.

## Optional skills installation on your own machine

Run these commands in your repo **only if you want the skills activated inside Codex**. Installation and connector permissions are explicit user actions; the ZIP intentionally does not bundle external skill repositories.

```bash
npx skills add https://github.com/Leonxlnx/taste-skill --skill design-taste-frontend
npx skills add https://github.com/nextlevelbuilder/ui-ux-pro-max-skill --skill ui-ux-pro-max
npx skills add https://github.com/pbakaus/impeccable --skill impeccable
npx skills add https://github.com/DietrichGebert/ponytail --skill ponytail
```

Use the skill names supported by your installed Codex/CLI version. Check each repository's README for up-to-date syntax before installing.

## Prompt 1. Audit before editing

> Read AGENTS.md, README.md, docs/ARCHITECTURE.md, docs/DESIGN_SYSTEM.md, docs/CONTENT_SOURCES.md and docs/QA_REPORT.md and docs/AUDIT_VERIFICATION.md. Apply Taste Skill, UI UX Pro Max, Impeccable and Ponytail if installed. Audit the current React + Vite + TypeScript portfolio for UX, responsive behavior, keyboard accessibility, copy accuracy, motion and source architecture. Distinguish verified defects from aesthetic suggestions. Do not edit code yet. Return prioritized findings, affected files and the smallest safe plan.

## Prompt 2. Implement a focused UI improvement

> Preserve Portfolio v8's approved Data Foundry art direction, both languages, both themes and current content facts. Improve [SPECIFIC AREA]. Use existing CSS, Motion for React and Lucide where possible; add no library unless there is a documented need. Keep feature ownership intact and avoid changes outside the requested area. Run `npm run check:all` and inspect desktop at 1440px and mobile at 390px and 320px. Show screenshots plus a concise changed-files summary. Do not invent any results that were not measured.

## Prompt 3. Add or update project content

> Update [PROJECT] based only on the attached README or a specific new source. Read docs/CONTENT_SOURCES.md first. Edit `src/content/projects.ts` in EN and VI; only change components if presentation actually needs it. Retain limitations and avoid unverified deployment metrics. Run validation, tests and build. Review the direct hash URL and the return link.

## Prompt 4. Make a maintainability refactor

> Refactor [FEATURE] within the feature-based architecture in docs/ARCHITECTURE.md. Prefer smaller, coherent components and local state. No service layers, global stores or class wrappers without a concrete need. Preserve behavior and CSS. Add/update a test only for the actual behavior being changed. Run typecheck, tests, build, then inspect visual regression at mobile and desktop sizes.

## Release gate

`npm run check:all` passes, both languages/themes and all 7+ routes work in a real browser, and no horizontal overflow or console errors appear. A static screenshot is **not** a substitute for running the React app. If you cannot install dependencies or run the build, say so explicitly and keep deployment blocked.
