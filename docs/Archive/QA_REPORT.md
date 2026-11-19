# QA and remaining verification

> Historical record of an earlier revision. Its results, paths and limitations describe that revision; do not use its setup or release instructions as current guidance. Start with the [current README](../../README.md) and [Runbook](../RUNBOOK.md).

**Experience refinement:** See [Experience redesign verification](#experience-redesign-verification) for the owner-verified content update and its local production-build/browser checks.

**v8.1 update:** The production build and real Chrome verification now pass. See [the latest refinement checks](V8_1_REFINEMENT.md) and [the initial v8.1 report](V8_1_POLISH.md). The packaging-era results and limitations below are retained as historical context.

This report distinguishes checks actually run during v8 packaging from checks that require dependencies or user-machine access.

## Completed in the packaging environment

* Reviewed original v6 source architecture before refactoring. The main component, content and all CSS were formerly concentrated in three files.
* Verified original CV/README/diary facts and user-supplied LinkedIn role information against localized v8 content.
* Seven Node native tests pass: EN/VI key parity, project and role schemas, core claims and hash route behavior.
* Content validation passes for two languages, two projects, three roles, three Research/Honors entries, Notes and CV.
* 35 source TS/TSX modules passed TypeScript syntax transpilation.
* An internal structural TypeScript analysis using temporary external-library stubs found no local type errors. **This is not a substitute for a real `npm run typecheck` using actual package type definitions.**
* CSS sections were parsed successfully and split by responsibility.
* The migration installer was exercised against a temporary clean Git repository; `.git` and an unrelated tracked file were preserved, while known legacy entry files were removed.
* At 320, 390 and 768 px in static layout inspection, the ELT Run control did not overlap its progress/log; document overflow remained false.
* Static HTML generated from the v8 React component definitions and real CSS was inspected at 320, 390, 768 and 1440px for Home; Weather, Tiki and Backend at mobile and desktop. No document-level horizontal overflow was observed. **These static renders do not execute the actual React hydration, routing or animation runtime.**

## Not verified here

* Full `npm install` / `npm run build` because the sandbox could not resolve `registry.npmjs.org` (confirmed `EAI_AGAIN` during an attempted `npm install`).
* Typechecking against actual React/Vite/Motion/Lucide type declarations rather than temporary test stubs.
* End-to-end navigation, React state transitions, reduced-motion and animation performance in a running Vite build.
* Lighthouse LCP, INP, CLS and actual device performance. No unmeasured score is claimed.

## Release gate on the user machine or Codex

1. `npm install`, `npm run check:all`, commit the lockfile.
2. Open running Vite output and exercise all Home/Weather/Tiki/Bosch/SGOD/Backend/Notes routes.
3. Test EN/VI and Dark/Light in each route, browser Back/Forward, Intro first session, keyboard focus, screen reader labels, and reduced motion.
4. Run actual 320, 390, 768, 1024 and 1440px browser screenshots and fix any overflow.
5. Use DevTools or Lighthouse for measured web vitals before publishing.

Do not mark the production build 'passed' until steps 1 and 2 are completed.

## Experience redesign verification

Scope: Home Experience and `/experience/bosch`, `/experience/sgoddata`, `/experience/backend`. The owner-supplied brief is the factual authority; no additional screenshots or prototype were required. No commit, push, merge or deployment was performed.

Before: Home repeated role copy separately from detail records, omitted internship status for individual roles, and used a generic introduction. Detail illustrations showed three generic nodes on fixed gradients; Bosch lacked the owner-confirmed Notebooks/PySpark workflow, and the SGOD pages did not fully explain replay trade-offs, modularity or service boundaries.

After: Home and details share typed job records. Bosch remains one company group and SGOD one group with two roles. Each role displays its exact title, period, internship status and approved EN/VI summary. Legal company names and location are available without replacing short brand headings. The editorial timeline, palette and radii are retained. Details use three Bosch responsibility sections and four for each SGOD role, localized workflow diagrams, section navigation, stack and concise scope notes. The existing generic role illustration and its unused styles/copy were replaced rather than layered with another implementation.

Facts checked: Bosch Data Analyst (Audit - Metric), August 2026 to Present; SGOD Data Engineer, September 2025 to March 2026; SGOD Back End Developer, March to August 2025; company period March 2025 to March 2026. All are internships. Bosch includes Fabric Notebooks and PySpark without invented achievements. Kafka persistence/manual commits are described with the replay window after storage and before commit, without exactly-once or duplicate-elimination guarantees. Backend explains NestJS, Speech-to-Text, Elasticsearch, HTTP/gRPC and Clean/Hexagonal boundaries without invented infrastructure or metrics. No unresolved conflict with the supplied brief was found; the existing public CV was not regenerated.

Verification completed:

- `npm run check:all`: content validation, four native test files, TypeScript and Vite build pass. New regression checks cover employer grouping, role titles/types/dates, confirmed technologies, section counts and recovery/architecture content. The initial regression run failed before the new content model existed.
- Chrome 157.0.8103.78: Home and three detail pages at 320, 390, 768 and 1440px × EN/VI × Dark/Light (64 layouts); no document overflow or checked text escaping its section/figure. Each Home variant has two employers, three roles and three localized internship labels. Details have the expected section count, heading focus and 2px figure radius.
- Additional layout checks at 620, 621, 850, 851 and 1920px on all four surfaces with VI copy (20 layouts).
- Interaction checks at 390px across EN/VI × Dark/Light × normal/reduced motion: all three Home role links, section-heading focus, preference changes retaining the current route, related Tiki link and browser Back, contextual returns to the Home Experience heading. Native Enter activation of a Home role link also passes.
- Representative images inspected: Home before/after desktop, Bosch desktop, Home VI/light mobile, SGOD Data Engineer VI/light mobile, Backend EN/light tablet. Seven screenshots and temporary raw results are stored only under `/tmp/portfolio-experience-qa`; no repository links depend on them.
- No uncaught runtime exceptions in the completed interaction run. `git diff --check` passes. Unrelated EN/VI UI records were compared structurally with the baseline; project, research, education, Notes, Contact, Hero and Foundry modules have no changes.

Changed files: `src/content/experience.ts`, `src/content/index.ts`, `src/content/ui.ts`, `src/features/home/ExperienceSection.tsx`, `src/features/experience/ExperiencePage.tsx`, `src/features/experience/RoleIllustration.tsx`, `src/styles/home.css`, `src/styles/detail.css`, `src/styles/responsive.css`, `tests/content.test.mjs`, `docs/CONTENT_SOURCES.md`, `docs/DESIGN_SYSTEM.md`, `docs/QA_REPORT.md`.

Workflow: Ponytail reuse of current components, native semantic HTML, content module and route/focus helpers; Taste/Impeccable visual and responsive review within the approved identity; UI UX Pro Max heading-hierarchy guidance. No dependencies or new runtime abstractions were added. The existing Impeccable engine availability limit remains; no generic detector/gate score is claimed.

Limits: browser checks used local headless Chrome with emulated viewports and pointer/keyboard input. Physical touch devices, Safari/Firefox, a full assistive-technology session, Lighthouse/field performance and deployed production pages were not tested. Screenshots prove layout, not physical-device behavior.
