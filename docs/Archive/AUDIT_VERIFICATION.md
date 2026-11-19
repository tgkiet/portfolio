# Independent post-package audit and migration verification

> Historical record of an earlier revision. Its results, paths and limitations describe that revision; do not use its setup or release instructions as current guidance. Start with the [current README](../../README.md) and [Runbook](../RUNBOOK.md).

For current production build and browser results, see [v8.1 verification](V8_1_POLISH.md). This document records the original archived-source audit.

Date: 2026-11-16. Scope: source originally distributed as `Tran_Gia_Kiet_Portfolio_v8_Production_Source.zip`. This audit does not claim a successful Vite production build.

## Verified directly against the archived source

- Original ZIP integrity: `ZipFile.testzip() == None`; all 69 entries matched the extracted source byte-for-byte before the correction.
- Node.js v22.16.0: `npm run test` passed **7 of 7** native tests; `npm run check:content` passed.
- Global TypeScript transpilation syntax check: **35** TS/TSX source files passed without syntactic errors. This is *not* full typechecking against React/Vite types.
- CSS parsing: **11** stylesheets parsed without syntax errors.
- Source-based content review: the CV states Bosch from Aug 2026, SGOD Data Engineer Sep 2025 to Mar 2026, Weather 52 query locations, 32 dbt tests, 1.8M-record mart and expected graduation 2027. The supplied LinkedIn screenshots add SGOD Back End Developer Mar to Aug 2025. Project descriptions distinguish forecasted PM2.5 from measurements at physical monitoring stations. The two supplied Weather READMEs differ on Airflow version, and the website wisely avoids claiming one version.
- `public/Tran_Gia_Kiet_CV.pdf` is present and readable. **Privacy warning:** the publicly downloadable CV includes a phone number. Review what should be public before deploying.
- GitHub Pages configuration uses relative Vite base and hash navigation; static source review only, not an actual Pages deployment.

## Migration defect discovered and corrected

The original `scripts/install_into_repo.py` copied `src`, `docs`, `public`, `scripts` and `.github`, but omitted **`tests/` and `README.md`**. Migrated repositories could therefore retain an outdated README and fail `npm run test` because the suite had not been copied.

**Fix in this audited archive:** include `tests` in `DIRECTORIES` and `README.md` in `FILES`; update `docs/RUNBOOK.md`. We ran the corrected installer against a temporary clean Git repository and verified: `.git`/HEAD unchanged, old `src/App.jsx` removed, new `src/app/App.tsx` present, README updated, tests copied, unrelated tracked file preserved; `npm run test` then passed 7/7 *inside the migrated repository*. Installer correctly refuses a second run when the tree is dirty.

## Outstanding release gates

**Blocking for confirmed production readiness**

1. `npm install` is required to generate the missing `package-lock.json`; commit that lockfile. No fabricated lockfile is included.
2. `npm run check:all` and `npm run build` could not be completed in the audit environment because DNS for `registry.npmjs.org` fails with `EAI_AGAIN`. `npm run typecheck` stops with `TS2688: Cannot find type definition file for 'vite/client'` because packages are not installed. This is **not proof the source passes or fails full typecheck**.
3. Run the built React app in a real browser and validate route transitions, ELT state, keyboard navigation, reduced motion, EN/VI and dark/light. Previous static renders do not execute interactive React.

**Recommended follow-up, not a reason to discard the architecture**

- PageBack links for project/experience details target Home (`#/`), not the originating Work/Experience section. Improve context restoration if desired.
- Route transitions scroll to top but do not explicitly focus the new main heading; audit screen reader and keyboard navigation.
- Hash routes are appropriate for Github Pages static hosting, but case-study SEO/deep indexing may be limited. Revisit only if search indexing becomes a requirement.
- Font families reference Inter and Instrument Sans without bundled font files, so rendering varies by system. Validate typography on real devices.
- The installer intentionally overlays known files and removes only a small list of obsolete v6 entry points. **It is not a destructive full sync**. Review any unknown leftover v5 files and existing old lockfile after migration.

## Release commands on Ubuntu

```bash
npm install
npm run check:content
npm test
npm run typecheck
npm run build
npm run preview
```

After success, commit `package-lock.json`, capture at least one desktop and one mobile browser check, and confirm the published site and routes. Mark production ready only after these checks succeed.
