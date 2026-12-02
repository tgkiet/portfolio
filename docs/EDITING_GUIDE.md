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
| Research/Honors | `src/content/research.ts`: stable `id`, year, localized date, original title, subtitle, evidence URL, localized award |
| Tools | `src/content/toolkit.ts` and `src/content/ui.ts` (`about.groups`): four ordered groups and localized context |
| Notes | `src/content/notes.ts`: localized category/title/summary/parts under `kafka`, `quality`, `time` |
| Theme/global style | `src/styles/tokens.css`, `src/styles/base.css`; follow [Design System](DESIGN_SYSTEM.md) |
| Home/Foundry/project/detail/responsive style | `src/styles/home.css`, `src/styles/hero.css`, `src/styles/foundry.css`, `src/styles/projects.css`, `src/styles/detail.css`, `src/styles/responsive.css` |
| Shared navigation/Intro UI | `src/components/layout/Header.tsx`, `src/components/layout/Intro.tsx`; orchestration in `src/app/App.tsx` |
| Project/role diagrams | `src/features/projects/Artwork.tsx`, `src/features/experience/RoleIllustration.tsx`; project labels in `ui.ts`, role-specific labels in `experience.ts` |
| CV, favicon and social preview | `public/CV_Tran_Gia_Kiet.pdf`, `public/favicon.svg`, `public/social-preview.png` |
| Cover art and editable social | Local `.design-input/coastal-design-kit/` and tracked `public/assets/coastal/` |
| Static social/SEO metadata | `index.html`; runtime document titles in `src/app/App.tsx` |

## Content changes

- Keep EN/VI keys and structured arrays aligned. Tool names, profile facts and official paper titles are shared where appropriate; do not translate official paper titles independently.
- Home role summaries come from `jobs[id][lang].summary`; details prefer `overview` if present. Maintain the prescribed distinction for Bosch rather than copying divergent prose into Home JSX.
- Keep `employers` grouping and role IDs consistent with `jobs`; do not duplicate SGOD or infer its overall tenure from the selective CV's Data Engineer-only line. Role badges remain separate from titles.
- Weather's four stages and three stat slots must remain meaningful. Add approved detail inside existing slots without losing joins, time keys, source provenance, historical/freshness limits or the snapshot caveat. Keep Tiki replay/commit trade-offs and all three role pages.
- Research needs four unique IDs because STAIS occurs twice. Keep publications in reverse chronological order and preserve original titles and source evidence. Records with a localized `award` appear under Honors. Add or change records only with owner-confirmed evidence and corresponding checks.
- Foundry fixture changes require matching EN/VI feedback and model tests. Do not conflate synthetic totals with real project metrics.
- A Notes key automatically feeds the index and `#/notes/<key>` route via content-ID guards. There are currently three articles; the validator checks each article's sections but does not enforce that article count. An authorized addition needs EN/VI regression review and an update to the validator's fixed success message. Adding a project is not data-only: its renderer and route guard must support the new case.

## CV

The current resume is `public/CV_Tran_Gia_Kiet.pdf`, served at `/CV_Tran_Gia_Kiet.pdf`. `profile.cv` is the canonical runtime reference. Header desktop/mobile controls derive their URL from that value and Vite's base, and derive the download filename from it. Preserve the existing labels and download behavior.

For an approved replacement, validate the actual PDF (text, page rendering and embedded links), then build and open/download the served artifact. Compare source/build/download bytes. Do not rename an old CV to disguise a missing new one, publish a second unrequested resume, or add its phone number as a new web field. If the approved filename changes, update `profile.cv`, current docs and focused tests together; historical reports keep historical filenames.

## Coastal artwork and branding

1. Keep the approved master, responsive variants, provenance and inventory in the Git-ignored `.design-input/coastal-design-kit/`. Keep a recoverable copy of unique sources before replacing a kit.
2. Decode and hash each approved WebP, then copy the five `hero-desktop-*.webp` and `hero-mobile-*.webp` variants byte for byte into `public/assets/coastal/background/`. Preserve filenames and the 800/1200/1672 desktop and 720/941 mobile source widths. Document portrait crop and resampling in the kit inventory. The animated welcome uses small derivatives of those crops. Their source, blur radius, dimensions and hashes are recorded in the [runtime asset inventory](THIRD_PARTY.md#coastal-welcome-derivatives).
3. If the social preview uses the old scene, update the kit's `social-preview/index.html` with the approved master. Export at 1200×630 using the kit README. Review both full size and thumbnail size before replacing `public/social-preview.png`. Keep the shared OG/Twitter URL and dimensions in `index.html`, and describe the new artwork accurately in both alt fields.
4. Keep the approved logo, name lettering, orbit and favicon byte-identical unless a branding change is separately authorized. The editable composition references those SVGs directly. `docs/assets/social-preview.svg` remains the historical Foundry preview source.
5. Compare source and destination hashes, run the full checks, and inspect the welcome, reveal, settled Cover and boundary in both themes at mobile and desktop widths. Sample the composited image behind letters at bright placements. Adjust the feathered scene treatment in `src/styles/intro.css` as needed and keep the letterforms clean. Vite copies tracked runtime exports.

## Verification and review

Run `npm run check:all` and `git diff --check`, then use the [manual browser checklist](RUNBOOK.md#manual-browser-qa) for affected EN/VI, Dark/Light and mobile/desktop states. Store QA screenshots/JSON in `/tmp`. Tests check parity and selected facts, not full layout or source authenticity. If a claim conflicts with a source, report it before rewriting facts.

Review the scoped diff and untracked files. Do not commit, push, merge or deploy without explicit owner authorization. Preserve owner-provided untracked material.
