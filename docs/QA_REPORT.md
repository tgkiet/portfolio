# QA and remaining verification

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
