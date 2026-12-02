# Tran Gia Kiet Portfolio

Personal portfolio for Tran Gia Kiet, a **Data Engineer** working across ELT, streaming, Analytics Engineering, Data Analytics and BI. Built with React 19, TypeScript, Vite 7, Motion (`framer-motion`) and Lucide React. Static frontend, no backend.

The live site is [trangiakiet.pages.dev](https://trangiakiet.pages.dev/). English and dark are the defaults. Coastal Engineering pairs the A Gentle Arrival cover with the Data Foundry Review 09 layout and Experience refinements.

## Run locally

Use Node.js **22.12 or newer** and npm; the lockfile is tracked. From the repository root:

```bash
npm ci
npm run dev
```

Vite prints the development URL, normally `http://localhost:5173/`. Validate and inspect the production bundle:

```bash
npm run check:all
npm run preview -- --host 127.0.0.1
```

`check:all` validates content, runs the native tests, typechecks and builds `dist/`. Preview normally serves `http://localhost:4173/`. See the [runbook](docs/RUNBOOK.md) for browser checks.

## Website

- Home: Coastal Cover, Header, Hero with the interactive ELT/ETL Data Foundry, Experience timeline, Selected Work, Research & Honors, About with education and four toolkit groups, then Contact.
- Two independent project case studies: Vietnam Weather & Air Quality Analytics Platform and the SGOD Tiki collection pipeline.
- Three role pages: Bosch, SGOD Data Engineer and SGOD Back End Developer. Both SGOD roles share one employer group.
- Four research/honor entries: STAIS 2026, STAIS 2025, AIKING 2025 and HUIT 2024. Three independent Engineering Notes articles.
- Hash routes such as `#/projects/weather`, `#/experience/backend` and `#/notes`; the Coastal Intro Cover stays mounted on Home. A first session starts at the Cover; later ordinary Home entries start at the Engineering Homepage.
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
| `public/` | Responsive Cover WebPs, branding SVGs, social preview and approved CV |
| `.design-input/coastal-design-kit/` | Local, Git-ignored art sources, inventory and editable social composition |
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

The application builds from the tracked files in `public/`. For owner-approved art changes, use the [Coastal artwork workflow](docs/EDITING_GUIDE.md#coastal-artwork-and-branding) and the local kit inventory.

## Hosting

Owner-confirmed production configuration: private GitHub repository `tgkiet/portfolio`, Cloudflare Pages, production branch `main`, build command `npm run build`, output `dist`, production URL above. Deployment settings live outside this repository. No GitHub Actions deployment workflow is tracked. Hash routing is the application's existing strategy, not a Cloudflare requirement.

Follow the [release and recovery procedure](docs/RUNBOOK.md#deployment-and-recovery). Do not commit, push, merge or deploy without explicit authorization.
