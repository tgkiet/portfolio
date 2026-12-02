# Runbook

Operational authority for local work, verification and the owner's Cloudflare Pages setup. Start with [README](../README.md); architecture and editing details live in their own documents. Historical results in [Archive](Archive/) do not substitute for a new check.

## Requirements and local development

Use Node.js **22.12 or newer** and npm. Node 22.22.2 was used for this maintenance verification. The Vite 7/plugin engine range requires at least Node 22.12 on the Node 22 line; the content scripts also use Node's built-in TypeScript stripping flag. Python 3 is needed only for the retained legacy installer, not the application/build.

From the repository root:

```bash
npm ci
npm run dev
```

`npm ci` uses the tracked `package-lock.json` and requires registry access when dependencies are not cached. It replaces `node_modules`; do not use it to hide a package/lock mismatch. Use `npm install` only for an intentional dependency/lockfile change, then review that diff. Vite prints its URL (normally port 5173). The package's dev/preview scripts bind `0.0.0.0`; append `-- --host 127.0.0.1` to restrict a local session to loopback.

## Commands and what they prove

| Command | Actual implementation / scope |
| --- | --- |
| `npm run check:content` | `scripts/validate-content.mjs`; required assets/records, four distinct research IDs, selected facts and content guardrails |
| `npm run test` | `node --experimental-strip-types --test tests/*.test.mjs`; all flat native test files |
| `npm run typecheck` | `tsc --noEmit` with real installed package types |
| `npm run build` | TypeScript check then Vite output in `dist/`; does not run content validation/native tests |
| `npm run check` | Content validation, native tests, typecheck |
| `npm run check:all` | `check` followed by production `build` |
| `npm run preview` | Serves the built `dist/` (normally port 4173); not a production hosting service |
| `git diff --check` | Diff whitespace/errors; not semantic or link validation |

Tests cover translation shapes and selected content, role grouping/dates, CV signature/path, social image/metadata, education/brand/Bosch/Weather/research/skills regressions, the pure Foundry model, hash/preference helpers and semantic color pairs. Related assertions intentionally overlap across general content and CV-alignment regressions. They do not mount React or automatically verify UI timers, focus, menu operation, downloads, every contrast state or external evidence availability.

For a clearer native assertion report, run an individual file directly, for example `node --experimental-strip-types tests/content-alignment.test.mjs`. No separate browser-test framework/script is tracked; manual checks below remain required for UI/behavioral work.

## Production bundle preview

```bash
npm run check:all
npm run preview -- --host 127.0.0.1
```

After source changes, rebuild before treating preview as evidence. Confirm `dist/index.html`, the five Cover WebPs, generated chunks and `dist/CV_Tran_Gia_Kiet.pdf` exist. Open a direct `#/projects/weather` or `#/experience/backend` URL. Verify both CV controls serve the root PDF with its original bytes. Confirm `dist/social-preview.png` serves the 1200×630 PNG referenced by the shared metadata.

## Manual browser QA

Scale checks to the change, while preserving these acceptance criteria:

- Inspect 320/390px phones, 768/1024px tablet and 1440px desktop; include relevant breakpoint edges. Check EN/VI and Dark/Light on Home, Weather, Tiki, all three Experience pages, Notes index/articles and unknown-route fallback when routing changes.
- Verify direct hash links, Back/Forward, heading/section focus, skip link, contextual Work/Experience returns, Notes links and preference changes retaining the route.
- Check Experience before Selected Work in the Home reading order and both menus. Activate Research from the menu at 1366 × 768 and verify all four records and evidence controls fit in the landing viewport. At phone widths, check Publications before Honors and Education before all four Toolkit groups. Tab through the four distinct evidence links.
- Check first-session Cover entry without marking it seen on mount, native wheel/touch/reverse scroll, keyboard exploration and skip-to-main, plus reduced motion. Confirm the Cover remains mounted and Foundry retains mode/run/inspection state across scrolling. Test repeated ordinary Home entry at the Header, explicit Work/Experience navigation overriding entry defaults, refresh before/after entering Homepage and Back/Forward scroll restoration across lazy routes. Confirm no background artwork requests on secondary routes or a session-seen entry that stays below Cover. Blocked/cleared storage can lose refresh restoration or start a new introduction; it must not crash the app.
- Use a fresh session to inspect the original greeting, coastal reveal and settled Cover. Interrupt typing and reveal by entering the Homepage, then scroll back to the settled Cover. Refresh during typing and verify the opening does not replay. Check the transition into the Header in each theme and verify that enabling reduced motion mid-opening settles it.
- For cold or delayed Cover checks, record HTTP cache and `portfolio-opening-v1` / `portfolio-intro` session state independently. A fresh animated visit should request one soft crop and one sharp candidate. Delay the sharp request past the welcome and check that the soft scene stays until the sharp image arrives. A settled or reduced-motion Cover should request only the sharp image. Record discovery and response timings separately from visible artwork in the filmstrip.
- Exercise Foundry ELT/ETL, raw versus cleaned load, stage inspection/disclosure, completion/total, replay, reset, mode-change cancellation and navigation during a run. Exercise Weather stage selection.
- Open/close the mobile menu, use Escape and keyboard activation, inspect focus rings and touch-usable targets. Check overlap/overflow, language wrapping, confidential/synthetic-data caveats and current CV downloads.
- Test normal and reduced motion. For failure checks, block a local lazy route chunk and verify that focus reaches the error heading. Check the keyboard focus indicator and confirm that the skip link still reaches the error landmark. Block Cover images and confirm the solid scenic fallback and readable name. Record expected injected failures separately from unexpected browser errors and failed requests.

Save raw QA under `/tmp` and package only requested review evidence outside the repository. Record the browser, viewports, states and actual checks. Headless viewport and touch emulation have different coverage from physical devices, and localhost performance samples do not establish field vitals.

## Production configuration

The owner confirms:

| Setting | Value |
| --- | --- |
| GitHub repository | `tgkiet/portfolio` (private) |
| Host | Cloudflare Pages |
| Production branch | `main` |
| Build command | `npm run build` |
| Build output | `dist` |
| Production URL | [https://trangiakiet.pages.dev/](https://trangiakiet.pages.dev/) |

These are owner-confirmed dashboard settings, not a tracked deployment configuration. No `.github/workflows/deploy.yml` or other GitHub Actions workflow exists in this baseline. Do not enable GitHub Pages, add a workflow, change routing/base or edit provider settings merely to follow old reports. Hash fragments are the existing application router, independent of the hosting provider.

## Deployment and recovery

Only perform consequential Git/deployment actions with explicit owner authorization. A push can trigger the connected Pages integration, including branch previews depending on dashboard settings; absence of a local deploy command is not proof that pushing is harmless. See [Cloudflare Git integration](https://developers.cloudflare.com/pages/configuration/git-integration/).

Before an authorized release, run `check:all`, inspect the built bundle and diff/untracked files, and provide the owner with the tested revision and remaining limits. After the owner-approved change reaches `main`, check the Cloudflare build/deployment logs and deployed commit. Confirm the live page, direct hash routes, EN/VI/themes and CV/social asset responses. The configured build command alone does not establish that native tests ran remotely.

For owner-approved rollback, identify a known-good successful **production** deployment and review its commit. Cloudflare's documented dashboard procedure uses the project's Deployments list and the target's action menu to roll back after confirmation; preview deployments are ineligible. This changes the served deployment, not Git history. Coordinate a subsequent reviewed source correction so a later build does not reintroduce the problem. The procedure was checked against [Cloudflare rollback documentation](https://developers.cloudflare.com/pages/configuration/rollbacks/), but no rollback was executed or tested against this account. Do not reset history or automate recovery without permission.

## Troubleshooting

| Symptom | Check / response |
| --- | --- |
| npm DNS/registry failure | Check connectivity/proxy/registry access; report the failed command. Do not claim a source/build verdict from an unavailable dependency install. |
| Unsupported Node/unknown strip flag | Check Node version and installed Vite/plugin engine requirements; use a supported runtime. |
| Missing `vite/client` or `tsc` | Check dependency installation and lockfile consistency; dev dependencies are required for build/typecheck. |
| Blank site or stale assets | Compare deployed commit/build logs; inspect browser errors and asset paths. Validate a fresh local build before changing Vite base or routing. |
| Content not updating in preview | Rebuild `dist/`; preview does not compile source changes. |
| PDF URL returns HTML | Confirm exact public filename, `profile.cv`, built asset and MIME/bytes. A 200 alone is insufficient. |
| Cover uses the wrong crop or an image fails | Check the selected `currentSrc`, image load and build hash against the asset inventory. The welcome and sharp pictures share the same portrait breakpoint. The soft layer or solid fallback remains usable while the sharp request is pending. See the [artwork workflow](EDITING_GUIDE.md#coastal-artwork-and-branding). |
| Home starts at Cover again | Check `portfolio-intro` sessionStorage access/clearing; Cover always remains reachable by reverse scrolling. `portfolio-scroll` holds per-entry refresh positions, saved on pagehide, not continuously. |
| Bilingual overflow or wrong fact | Inspect actual content/rendering; use [Editing Guide](EDITING_GUIDE.md) and [Content Sources](CONTENT_SOURCES.md), not historical values. |
| Broken link after moving docs | Resolve relative paths from the moved file, including anchors/case; check incoming links too. |

## Legacy migration installer

`scripts/install_into_repo.py` is retained historical executable source for the one-time v6→v8 overlay migration. It is not invoked by package scripts or needed for edits/deployments. It accepts one target-repository path, checks Git status/`.git` and source/target nesting, then overwrites known directories/files and removes a small named list of obsolete v6 files. It does not perform a transactional copy or preserve every unknown legacy layout.

Do not run it as a routine update command. Static inspection found that its `DIRECTORIES` includes `.github`, absent from this repository, so it can copy earlier directories before failing. Its file list omits `package-lock.json`. It can also copy untracked documents from its source tree. Target clean-tree checks do not make those source assumptions safe. Keep the script unchanged for this task; retiring or repairing it belongs in a separately reviewed change. Historical migration evidence remains in [the archived audit](Archive/AUDIT_VERIFICATION.md).
