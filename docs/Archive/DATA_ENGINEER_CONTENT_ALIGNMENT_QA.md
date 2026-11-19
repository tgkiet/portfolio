# Data Engineer content alignment: implementation and QA

> Historical record of an earlier revision. Its results, paths and limitations describe that revision; do not use its setup or release instructions as current guidance. Start with the [current README](../../README.md) and [Runbook](../RUNBOOK.md).

Date: 2026-11-19. Authority: the finalized owner-supplied content-alignment specification and the actual `public/CV_Tran_Gia_Kiet.pdf`. Work remained on `feature/data-engineer-content-update`; its starting commit and local `main` were both `4d5b384`. No checkout, rebase, commit, push, merge or deployment was performed.

## Factual alignment

| Field | Before → after |
| --- | --- |
| Primary brand | Data & Analytics Engineer → Data Engineer in Hero/global metadata/README/OG text; Weather retains Data & Analytics Engineer as its project role |
| Education | 3.73 / 4.00, generic 2023–2027 → 3.75/4.00, September 2023–March 2027 (Expected), localized without a duplicate expected label |
| Bosch | General preparation/reporting → exact approved Home summary, separate approved detail overview and three responsibility sections covering SharePoint + Azure SQL Database, Dataflow Gen2/Medallion, PySpark ETL on tables underlying a semantic model, SQL validation/query optimization, Fabric pipelines + Power Automate submission tracking and monthly reporting |
| Weather | Concise existing name → full official detail title; approved Home/detail copy adds Dockerized ELT, historical 1.8M mart and Telegram 24-hour forecasts, saved locations, alerts, freshness and deduplication |
| Research | Three entries → four distinct IDs: STAIS 2026, STAIS 2025, AIKING 2025, HUIT 2024; HUIT folder evidence superseded by the CV's direct certificate |
| CV download | Old filename → `/CV_Tran_Gia_Kiet.pdf` from the shared profile record, used by both existing Header controls |

Thirty-four prescribed EN/VI fields were compared programmatically with the finalized specification and match verbatim. Gold/output and Telegram paragraphs were incorporated into existing slots while retaining the original join/local-time and on-demand/periodic details. The compact Home Weather title remains concise; the full title and project role are in the existing detail heading/tag slots. No approved replacement text was shortened for layout.

Bosch retains its exact approved role title plus separate Internship indicator, dates and conceptual diagram geometry. Only diagram labels changed. Home/detail copy uses the existing typed role records, with one optional Bosch overview field to express the two separately prescribed paragraphs. No semantic-model ownership, dashboard authorship, performance gain or confidential fact was added.

## Preservation checks

Structural comparisons with the starting content pass for both SGOD role records, employer grouping/periods, the complete Tiki record, Notes, Introduction, Data Foundry, artwork labels, Contact and contact fields. Weather's three stat slots, quality, decisions, limitations and first three architecture stages are unchanged; its original Gold text remains before the new paragraph. Both source papers and original English titles remain alongside the new STAIS 2026 entry. STAIS 2026 has no award claim.

CSS, tokens, Hero/Foundry components and model, Experience diagram renderer, Notes, dependencies, lockfile, routes, animation/focus logic and deployment configuration have no changes. Hero headings/actions are unchanged. The OG SVG changes only its title text and the outdated role text; all element attributes/geometry are identical. Raster comparison confines changes to the removed role words at pixel rectangle `(137,398)–(284,426)`; dimensions remain 1200×630.

## CV validation and download

The PDF replacement was already present in the working tree at task start. Its bytes were not modified. Poppler reports one unencrypted A4 PDF 1.5 page, 142,137 bytes; text extraction, embedded links and page rendering succeeded. The actual page was visually inspected. Required text is present: Data Engineer, 3.75/4.00, March 2027, Azure SQL Database, Power Automate, EG-cDAGAN, 1.8M and 32 dbt tests. Embedded STAIS 2026, AIKING and HUIT URLs match the specification. The CV phone number was not added to the website.

SHA-256: `973b41259067d7cf3783fd2cff39af3f6a90ca2c5c142c557410c847ddf640da`.

The built `dist/CV_Tran_Gia_Kiet.pdf`, HTTP response and native Chrome downloads at desktop 1440px and mobile 390px match that hash and byte length. Both controls suggest `CV_Tran_Gia_Kiet.pdf` and finish downloading. Vite preview serves the root URL with HTTP 200 and `application/pdf`; Chrome opens it as a PDF document (`document.contentType = application/pdf`, navigation is not a download). Viewer-internal DOM is not used as evidence. The obsolete PDF is absent from `public` and the new build. Runtime/profile/validator/current editing instructions use the new CV. Historical QA and specification examples may still mention historical filenames.

## Tests and browser verification

- `npm run check:all`: content validation, all five native test files, TypeScript and production Vite build pass. New regressions first failed against the old facts, then pass for brand, education, Bosch facts, Weather provenance/Telegram, four research IDs/evidence, skill coverage and CV URL/PDF signature. Existing route, Foundry and semantic-theme contrast tests pass.
- `git diff --check` passes. Preservation assertions and the exact-copy comparison pass. Active CV-reference searches were performed with `git grep`/`rg`.
- Chrome 157.0.8103.78 against actual Vite production preview: Home, Weather, Tiki, Bosch, SGOD Data Engineer, Backend and Notes at 320/390/768/1440px × EN/VI × Dark/Light (112 layouts). No document horizontal overflow or checked heading/prose escaping the viewport. Home has four research entries and three role links; Weather has all three stat slots. Route heading focus, language and theme state pass.
- Interaction checks in all four language/theme pairs: ELT/ETL raw versus clean loads, completed city totals/365,000 VND, disclosure/reset/cancellation, mobile menu Escape/focus, keyboard project activation, Weather Gold selection, preference changes retaining route, Back/Forward and contextual return focus. Normal motion was exercised in the EN/dark representative flow; reduced motion in the other flows.
- Intro automatic completion, once-per-session reload, Skip, Escape and keyboard focus were exercised in EN/normal and VI/reduced motion. All three Notes articles received additional mobile route smoke checks.
- Representative before/after Hero and Bosch images, research, education/skills, Weather and changed OG image were inspected. Temporary screenshots, PDF renders, downloads and QA JSON stay under `/tmp`; no repository documentation links depend on them.

## Files changed

`AGENTS.md`, `README.md`, `docs/CONTENT_SOURCES.md`, `docs/EDITING_GUIDE.md`, `docs/DATA_ENGINEER_CONTENT_ALIGNMENT_QA.md`, `docs/assets/social-preview.svg`, `index.html`, `public/social-preview.png`, `scripts/validate-content.mjs`, `src/app/App.tsx`, `src/components/layout/Header.tsx`, `src/content/experience.ts`, `src/content/profile.ts`, `src/content/projects.ts`, `src/content/research.ts`, `src/content/toolkit.ts`, `src/content/ui.ts`, `src/features/experience/ExperiencePage.tsx`, `src/features/home/AboutSection.tsx`, `src/features/home/ResearchSection.tsx`, `src/features/projects/WeatherCase.tsx`, `tests/content.test.mjs`, `tests/content-alignment.test.mjs`. The owner's pre-existing CV migration consists of adding `public/CV_Tran_Gia_Kiet.pdf` and removing `public/Tran_Gia_Kiet_CV.pdf`. The owner's untracked copy of the specification under `docs/` was left untouched. Historical QA reports were not edited.

## Open issues and coverage limits

No unresolved implementation or factual blocker was found. External Google Drive availability, deployed production URLs/social caches, Safari/Firefox, physical devices, full screen-reader behavior and Lighthouse/field metrics were not verified. All browser results above are local headless Chrome with emulated viewports and pointer/key events. Local `main` was inspected; no remote fetch or freshness claim is made.
