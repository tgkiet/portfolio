# Tran Gia Kiet Portfolio

Personal portfolio for Tran Gia Kiet, a **Data Engineer** working across ELT, streaming, Analytics Engineering, Data Analytics and BI. Built with React 19, TypeScript, Vite 7, Motion (`framer-motion`) and Lucide React. Static frontend, no backend.

Live site: [trangiakiet.pages.dev](https://trangiakiet.pages.dev/). English and dark theme are the defaults; Vietnamese and light theme are available. Home opens with the Coastal Realism Revision 1.2 Hero. The rest of the site follows Data Foundry Review 09, including the v8.1.1 and Experience refinements.

## Run locally

Use Node.js **22.12 or newer** and npm; the lockfile is tracked. From the repository root:

```bash
npm ci
npm run dev
```

Vite prints the development URL, normally `http://localhost:5173/`. Validate and inspect the production bundle:

```bash
npm run check:all
npm run preview
```

`check:all` validates content, runs the five native test files, typechecks and builds `dist/`. Preview normally serves `http://localhost:4173/`. Browser interaction checks are manual; see the [runbook](docs/RUNBOOK.md).

## Website

- Home: Coastal Hero, professional introduction with the interactive ELT/ETL Data Foundry, selected work, grouped Experience timeline, Research & Honors, education, four tool groups and Contact.
- Two independent project case studies: Vietnam Weather & Air Quality Analytics Platform and the SGOD Tiki collection pipeline.
- Three role pages: Bosch, SGOD Data Engineer and SGOD Back End Developer. Both SGOD roles share one employer group.
- Four research/honor entries: STAIS 2026, STAIS 2025, AIKING 2025 and HUIT 2024. Three independent Engineering Notes articles.
- Hash routes such as `#/projects/weather`, `#/experience/backend` and `#/notes`; Intro appears only on the first Home visit per browser session.
- An inspectable synthetic pipeline demonstration with run/reset and distinct ELT/ETL behavior. Project artwork is illustrative; Weather PM2.5 is modeled forecast data and its 52 locations are query coordinates, not monitoring stations.

## Repository map

| Path | Responsibility |
| --- | --- |
| `src/app/` | Routing, preferences, document title and focus orchestration |
| `src/content/` | Typed English/Vietnamese copy, facts and synthetic sample data |
| `src/features/` | Home, project, Experience and Notes views and feature state |
| `src/components/` | Shared layout, links, detail UI and error boundary |
| `src/styles/` | Tokens and styles by concern |
| `tests/`, `scripts/` | Native regressions and content validation; a retained legacy installer |
| `public/` | Approved CV PDF, coastal imagery and branding, favicon and social preview PNG |
| `docs/` | Current technical guidance; `docs/Archive/` holds historical records |

## Documentation

Humans start here; coding agents start with [AGENTS.md](AGENTS.md). Both use the same technical references:

- [Architecture](docs/ARCHITECTURE.md): feature boundaries, routes and state ownership.
- [Design system](docs/DESIGN_SYSTEM.md): approved layout, tokens, motion and accessibility conventions.
- [Content sources](docs/CONTENT_SOURCES.md): approved facts, evidence and claim boundaries.
- [Editing guide](docs/EDITING_GUIDE.md): which records and assets to update together.
- [Runbook](docs/RUNBOOK.md): install, checks, manual QA, Cloudflare deployment and troubleshooting.
- [Third parties](docs/THIRD_PARTY.md): dependencies, assets and license metadata.

[Historical audits and implementation reports](docs/Archive/) retain their original results and limitations. They are evidence about past revisions, not current setup instructions.

## Hosting

Owner-confirmed production configuration: private GitHub repository `tgkiet/portfolio`, Cloudflare Pages, production branch `main`, build command `npm run build`, output `dist`, production URL above. Deployment settings live outside this repository. No GitHub Actions deployment workflow is tracked. Hash routing is the application's existing strategy, not a Cloudflare requirement.

Follow the [release and recovery procedure](docs/RUNBOOK.md#deployment-and-recovery). Do not commit, push, merge or deploy without explicit authorization.
