# Tran Gia Kiet Portfolio v8.1.1

Personal portfolio for Tran Gia Kiet, a Data Engineer working across ELT, streaming, analytics engineering and BI. Built with React, TypeScript and Vite.

React 19, Vite 7, Motion for React (Framer Motion) and Lucide React. Static frontend only. English and dark theme are the defaults; Vietnamese and light theme are available.

**Design baseline:** approved Data Foundry Review 09. Preserve its layout, content hierarchy, technical illustrations and restrained interactions. This is production source, not a packaged prototype or screenshot.

## Quick start

Requirements: Node.js **22** or newer, npm and Git.

```bash
npm install
npm run check
npm run dev
```

Open the URL printed by Vite. To verify the production bundle:

```bash
npm run build
npm run preview
```

`npm run check` verifies content, runs the content, navigation, Foundry and theme contrast test files and typechecks the React code. `npm run check:all` additionally builds the production bundle. `package-lock.json` is committed for reproducible deployment. Use `npm ci` for a clean install.

## v8.1 Design & UX Polish

The scoped v8.1.1 update shortens the three-line introduction, compacts the mobile Hero/Foundry, improves phone illustration labels and adds a homepage social preview. The approved desktop composition and factual content are preserved. See [v8.1.1 changes and QA](docs/V8_1_1_PRODUCTION_IMPROVEMENTS.md).

The Data Foundry presents a four-stage ELT/ETL pipeline. Visitors can run or reset it, compare raw versus clean loading, and reveal sample records by inspecting a stage. Weather and Tiki have distinct, localized workflow illustrations. Case studies include section navigation, engineering trade-offs and returns to the relevant Home section. Route headings receive keyboard focus after lazy pages mount.

See [the selective refinement report](docs/V8_1_REFINEMENT.md) and [v8.1 implementation and verification](docs/V8_1_POLISH.md). Earlier packaging reports remain historical records.

## What's inside

```text
src/
  app/                 Application wiring, hash navigation, preferences
  components/
    layout/            Header, Introduction
    ui/                Links, reveals, details, lazy-route error boundary
  content/             EN/VI content and type-safe records
  features/
    home/              Hero, ELT Workbench and homepage sections
    projects/          Weather and Tiki artwork, case studies
    experience/        Three role details and illustration
    notes/             Notes index and article pages
  styles/              Tokens, layout, Foundry, artwork, detail, responsive
  main.tsx
tests/                   Content parity, facts and navigation
scripts/                 Content check and safe Git repository migration
docs/                    Architecture, editing, runbook, skills and audit
public/                  CV PDF and favicon
.github/workflows/       GitHub Pages deployment
AGENTS.md                Instructions for Codex and coding agents
```

## Pages and behavior

* Home has an introduction, interactive ELT/ETL study, selected work, experience, research, education, practical tools and contact.
* Weather has a deeper case study: hourly forecasts across **52 query locations**, Bronze/Silver/Gold, **32 dbt tests**, Superset and Telegram.
* Tiki is a concise internship case study about Selenium, Kafka consumers, retries and recoverable storage.
* Experience details cover **Bosch**, SGOD Data Engineer and SGOD Back End Developer.
* Engineering Notes are separate from Home.
* Intro appears only on the first Home visit of a browser session. Direct links to details are not blocked.
* Page URLs use `#/...` hash routes, which work on GitHub Pages without server rewrites.

Weather PM2.5 is **modeled forecast data**, not measurements from 52 physical stations. Never remove this caveat or imply unverified operational metrics. Project previews are illustrations, not real dashboards.

## Editing and maintenance

* [Edit every part](docs/EDITING_GUIDE.md)
* [Architecture](docs/ARCHITECTURE.md)
* [Design system](docs/DESIGN_SYSTEM.md)
* [Runbook and Git migration](docs/RUNBOOK.md)
* [Codex prompts and skills](docs/CODEX_WORKFLOW.md)
* [Sources and claim boundaries](docs/CONTENT_SOURCES.md)
* [Audit and known verification limits](docs/QA_REPORT.md)
* [Post-package independent audit and migration fix](docs/AUDIT_VERIFICATION.md)

## Deploy

Push to your existing Git repository and enable **Settings → Pages → Build and deployment: GitHub Actions**. `.github/workflows/deploy.yml` builds on pushes to `main`. Do not deploy before `npm run check:all` succeeds locally or in CI.

## Deliberately not included

No backend, CMS, database, global state manager, animation framework beyond the already adopted Motion package, screenshots masquerading as real interfaces, bulky UI kit or preview HTML. Avoid adding these without a concrete user need.
