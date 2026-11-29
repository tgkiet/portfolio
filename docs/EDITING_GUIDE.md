# Editing guide

Read [Content Sources](CONTENT_SOURCES.md) for professional facts and [Architecture](ARCHITECTURE.md) for code ownership. Ordinary copy changes belong in `src/content/`, not duplicated JSX. Update English and Vietnamese together; preserve approved facts and current UI structure unless the task explicitly changes them.

Paths below are relative to the repository root.

| Change | Source and fields |
| --- | --- |
| Identity/contact/education/CV | `src/content/profile.ts`: `profile`, ISO start/graduation, exact localized `education.range`, GPA and `cv` |
| Header, Intro, Hero, Home introductions/summary copy | `src/content/ui.ts`: `nav`, `intro`, `hero`, `work`, `experience`, `research`, `about`, `contact` in EN/VI |
| Foundry copy/fixture/behavior | `src/content/ui.ts` (`foundry`), `src/content/foundry.ts`, `src/features/home/foundryModel.ts`, `src/features/home/Foundry.tsx` |
| Project details | `src/content/projects.ts`: Weather `stages`, `quality`, `serving`, `decisions`, `limitations`, `stats`; Tiki `steps`, `decisions`, `limitations` |
| Experience Home/details/figures | `src/content/experience.ts`: `jobs`, `employers`, period/type/location, localized `summary`, optional `overview`, `points`, `note`, `diagram`; Home/details reuse these records |
| Research/Honors | `src/content/research.ts`: stable `id`, year/date, original title, subtitle, evidence URL, localized award |
| Tools | `src/content/toolkit.ts` and `src/content/ui.ts` (`about.groups`): four ordered groups and localized context |
| Notes | `src/content/notes.ts`: localized category/title/summary/parts under `kafka`, `quality`, `time` |
| Theme/global style | `src/styles/tokens.css`, `src/styles/base.css`; follow [Design System](DESIGN_SYSTEM.md) |
| Home/Foundry/project/detail/responsive style | `src/styles/home.css`, `src/styles/hero.css`, `src/styles/foundry.css`, `src/styles/projects.css`, `src/styles/detail.css`, `src/styles/responsive.css` |
| Shared navigation/Intro UI | `src/components/layout/Header.tsx`, `src/components/layout/Intro.tsx`; orchestration in `src/app/App.tsx` |
| Project/role diagrams | `src/features/projects/Artwork.tsx`, `src/features/experience/RoleIllustration.tsx`; project labels in `ui.ts`, role-specific labels in `experience.ts` |
| CV / favicon / social preview | `public/CV_Tran_Gia_Kiet.pdf`, `public/favicon.svg`, `public/social-preview.png`; approved Coastal Kit Revision 1.2 (the retained `docs/assets/social-preview.svg` is historical) |
| Static social/SEO metadata | `index.html`; runtime document titles in `src/app/App.tsx` |

## Content changes

- Keep EN/VI keys and structured arrays aligned. Tool names, profile facts and official paper titles are shared where appropriate; do not translate official paper titles independently.
- Home role summaries come from `jobs[id][lang].summary`; details prefer `overview` if present. Maintain the prescribed distinction for Bosch rather than copying divergent prose into Home JSX.
- Keep `employers` grouping and role IDs consistent with `jobs`; do not duplicate SGOD or infer its overall tenure from the selective CV's Data Engineer-only line. Role badges remain separate from titles.
- Weather's four stages and three stat slots must remain meaningful. Add approved detail inside existing slots without losing joins, time keys, source provenance, historical/freshness limits or the snapshot caveat. Keep Tiki replay/commit trade-offs and all three role pages.
- Research needs four unique IDs; the renderer keys by `id`, not venue, because STAIS occurs twice. Preserve chronological order, original titles and source evidence. Add/change an entry only with owner-confirmed evidence and corresponding checks.
- Foundry fixture changes require matching EN/VI feedback and model tests. Do not conflate synthetic totals with real project metrics.
- A Notes key automatically feeds the index and `#/notes/<key>` route via content-ID guards. There are currently three articles; the validator checks each article's sections but does not enforce that article count. An authorized addition needs EN/VI regression review and an update to the validator's fixed success message. Adding a project is not data-only: its renderer and route guard must support the new case.

## CV and social assets

The current resume is `public/CV_Tran_Gia_Kiet.pdf`, served at `/CV_Tran_Gia_Kiet.pdf`. `profile.cv` is the canonical runtime reference. Header desktop/mobile controls derive their URL from that value and Vite's base, and derive the download filename from it. Preserve the existing labels and download behavior.

For an approved replacement, validate the actual PDF (text, page rendering and embedded links), then build and open/download the served artifact. Compare source/build/download bytes. Do not rename an old CV to disguise a missing new one, publish a second unrequested resume, or add its phone number as a new web field. If the approved filename changes, update `profile.cv`, current docs and focused tests together; historical reports keep historical filenames.

The social PNG is the approved Coastal Kit Revision 1.2 1200×630 artwork and is not generated automatically by `npm run build`. Preserve its approved bytes; `docs/assets/social-preview.svg` remains the historical Foundry source and does not generate this PNG. For a separately approved replacement, inspect the final artwork at full size and thumbnail size. Preserve `index.html` image URL, dimensions/alt and Twitter card metadata unless the task changes them. Shared hash-route previews are intentional.

## Verification and review

Run `npm run check:all` and `git diff --check`, then use the [manual browser checklist](RUNBOOK.md#manual-browser-qa) for affected EN/VI, Dark/Light and mobile/desktop states. Store QA screenshots/JSON in `/tmp`. Tests check parity and selected facts, not full layout or source authenticity. If a claim conflicts with a source, report it before rewriting facts.

Review the scoped diff and untracked files. Do not commit, push, merge or deploy without explicit owner authorization. Preserve owner-provided untracked material.
