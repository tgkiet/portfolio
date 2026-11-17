# Portfolio v8 implementation contract

**Read first:** `README.md`, `docs/ARCHITECTURE.md`, `docs/DESIGN_SYSTEM.md`, `docs/CONTENT_SOURCES.md`, `docs/QA_REPORT.md`, `docs/AUDIT_VERIFICATION.md`.

## Product

Personal editorial portfolio of Tran Gia Kiet, Data & Analytics Engineer. Design baseline is **Data Foundry Review 09**. Keep English and dark theme as defaults, Vietnamese and light available. Intro only once per browser session. Home gives a concise but substantive overview; Notes and case studies are independent pages.

## Architecture

* React 19, TypeScript, Vite 7, Motion (Framer Motion package), Lucide.
* Static GitHub Pages, hash routing, no backend.
* Feature-based code in `src/features`, shared UI in `src/components`, app orchestration in `src/app`.
* Content lives in `src/content`, including both languages.
* CSS tokens in `src/styles/tokens.css`; other styles by concern.
* Prefer function components and composition. Only use classes for actual class-based React APIs such as ErrorBoundary.

## UX and content safety

No AI-slop gradients, glassmorphism, gratuitous badges/cards, fake stats, filler slogans, decorative em dashes, duplicated dashboard layout or animation that hides vital information. Hover is additive; touch remains usable. Respect reduced motion. Weather PM2.5 is model forecast data and 52 locations are query coordinates, not monitoring stations. Tiki and both SGOD roles belong to SGOD. The name displayed on site is **Bosch**. Keep official paper titles unchanged and avoid publishing internal data.

## Development rules

* **Audit before editing.** Explain the scope and impact, including EN/VI and mobile.
* **Ponytail:** reuse existing helpers, CSS and dependencies; avoid speculative architecture.
* **Taste/UI UX Pro Max/Impeccable:** follow purpose, semantic design tokens, distinctive but comprehensible motion, visual inspection and a11y review.
* Keep browser QA screenshots and temporary QA JSON in `/tmp` by default; inspect only representative images. Do not add generated QA artifacts to Git.
* Run `npm run check:content`, `npm run test`, `npm run typecheck`, `npm run build` and inspect the built site before reporting completion.
* If npm/network prevents running a build, do not claim successful production verification.
* Never overwrite `.git`. Use `scripts/install_into_repo.py` from a clean working tree on a separate branch.
