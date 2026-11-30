# Portfolio implementation contract

## Purpose and authority

Personal editorial portfolio of Tran Gia Kiet, **Data Engineer**, with Analytics Engineering, Data Analytics, BI and Backend work. Read [README.md](README.md), then the references for the task below. Humans and agents share these documents; do not treat archived reports or completed plans as current operational instructions.

Implementation facts come from source/configuration and observed behavior. Professional facts come from the approved CV and owner-confirmed portfolio material described in [Content Sources](docs/CONTENT_SOURCES.md). Deployment facts come from the owner's confirmed configuration in the [Runbook](docs/RUNBOOK.md). Report conflicts rather than invent a resolution.

## Read by task

| Task | Current references |
| --- | --- |
| Content, EN/VI, CV or evidence | [Content Sources](docs/CONTENT_SOURCES.md), [Editing Guide](docs/EDITING_GUIDE.md) |
| UI, responsive layout, accessibility or motion | [Design System](docs/DESIGN_SYSTEM.md), [Architecture](docs/ARCHITECTURE.md) |
| Routing, state or feature structure | [Architecture](docs/ARCHITECTURE.md) |
| Tests, build, deployment or troubleshooting | [Runbook](docs/RUNBOOK.md), actual package scripts and tests |
| Dependencies, fonts or assets | [Third Party](docs/THIRD_PARTY.md) |

Consult `docs/Archive/` only for previous decisions, bugs or historical verification. Do not require those reports for ordinary changes.

## Boundaries and preservation

- React 19 + TypeScript + Vite 7; Motion is the `framer-motion` package; Lucide supplies icons. Static Cloudflare Pages frontend, hash routing, no backend.
- `src/app/` owns route/preferences/title/focus orchestration; `src/features/` owns views and feature state; `src/components/` owns shared UI; `src/content/` owns typed EN/VI copy and facts; `src/styles/` owns tokens/styles; `tests/` and `scripts/` own checks; `public/` owns downloadable/static assets.
- Update both languages together. Follow existing structured records and shared Home/detail data; content modules must not import React or DOM APIs.
- Preserve Coastal Engineering and A Gentle Arrival alongside the Data Foundry Review 09 layout, v8.1.1 and Experience refinements. Maintain typography, continuous surfaces, 2px panels/4px controls, routes, keyboard focus, motion and EN/dark defaults. The Cover remains mounted on Home and session state controls the entry position.
- Keep owner-approved art masters and editable social sources in the local Git-ignored `.design-input/coastal-design-kit/`. Copy only approved runtime exports into `public/` and verify dimensions, hashes and provenance using the [Editing Guide](docs/EDITING_GUIDE.md#coastal-artwork-and-branding). Build and runtime must work without the kit.
- Preserve two case studies, all three roles under two employers, four distinct research/honor entries, Notes and the interactive four-stage Foundry. Do not delete portfolio-only facts merely because the selective CV omits them.
- Retain professional claim boundaries in Content Sources: Bosch brand, both SGOD roles/Tiki under SGOD, original paper titles, modeled PM2.5, query coordinates and historical mart size. Publish no internal data, invented impact, fake live metrics or exactly-once guarantees.
- Use function components and composition; the route error boundary is the justified React class API. Reuse helpers, CSS and dependencies. Add no backend, global store, framework or abstraction without a demonstrated need.

## Work and verification

1. Audit before editing: check branch/status, inspect relevant code and callers, state scope and EN/VI/mobile impact. Preserve unrelated changes and stop if another task could conflict.
2. Make the smallest complete change. Use relevant installed skills when useful; the approved design and owner instructions take precedence over generic skill warnings. Do not redesign during documentation/content maintenance.
3. Run `npm run check:all` (content validation, tests, typecheck, build) and `git diff --check`. For behavioral changes, add/update meaningful regressions using the existing test architecture. Never weaken assertions just to make a failure pass.
4. Inspect the built site; test affected routes/interactions and representative EN/VI, Dark/Light and mobile/desktop states. Follow the Runbook's manual QA. A successful build does not prove browser behavior or production deployment.
5. Keep raw QA under `/tmp` and any requested compact owner pack outside the repository. Inspect representative images. Report exact commands, results, changed files and coverage limits. Keep generated QA artifacts out of Git.

## Git and owner review

- Do not overwrite `.git`, run broad cleanup/reset, checkout/rebase, or overwrite unrelated/untracked owner files without authorization.
- Do not commit, push, merge, release, deploy or change Cloudflare settings without explicit owner authorization. Leave scoped changes for review by default.
- `scripts/install_into_repo.py` is a legacy migration tool, not the workflow for normal repository edits; see the Runbook's limitations before considering it.
