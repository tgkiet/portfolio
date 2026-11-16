# Architecture and engineering decisions

## Goal

A well-structured static portfolio that can be updated independently by content, feature and style without introducing unnecessary complexity. React favors **functional composition** over class-heavy OOP; the error boundary is the one justified React class component. There is no backend or database.

## Boundaries

| Area | Owns | Must not own |
|---|---|---|
| `src/app` | Route interpretation, preferences, document title, lazy pages | Project copy, individual view layout |
| `src/components` | Small reusable UI and layout behavior | Project-specific business facts |
| `src/features/home` | Home's section composition, Foundry's local state | Global navigation preferences |
| `src/features/projects` | Art and Weather/Tiki case study interactions | Employment history data |
| `src/features/experience` | Role detail presentation | Notes, language storage |
| `src/features/notes` | Notes index and articles | Project or company routing logic |
| `src/content` | English/Vietnamese text and structured records | JSX, DOM access or hooks |
| `src/styles` | Design tokens, responsive and component CSS | Content strings or data |

The content modules have no imports from React. Shared components never import a feature to avoid circular dependencies. The application is the composition root and loads secondary pages through `React.lazy`.

## Route design

Hash navigation (`#/projects/weather`, `#/experience/backend`, `#/notes`) is a deliberate constraint for simple GitHub Pages deployment. `src/app/navigation.ts` contains pure route and safe preference helpers; `useHashRoute.ts` subscribes to `hashchange`. Switching theme/language retains the current route. Browser Back/Forward works through URL hash history. Pages have a visible Back link.

## State ownership

* App: language, theme, active route, first-session intro.
* Foundry: ELT/ETL mode, progress and log. Timers are canceled on mode change and unmount.
* Weather case: selected architecture stage.
* Navigation: whether the mobile menu is open.

No Redux, context provider or general state machine is needed. Each state is as local as practical.

## Rendering and performance

* Home is loaded first. Project, Experience and Notes pages load as separate chunks.
* Section reveals and transitions use transform/opacity, not geometry-changing animated height.
* Weather/Tiki illustrations use HTML/CSS/SVG; no external animation runtime beyond Motion.
* User preference for reduced motion is honored; interaction remains functional.
* No external font fetch is required. System fonts are safe fallback.
* Images are not needed to render the hero; the CV is an on-demand download.

## OOP vs React

An OOP-heavy service/controller/repository stack would be inappropriate for a static portfolio. We use TypeScript models, modular feature boundaries, single-purpose functions, React composition and a narrowly scoped class for catching route rendering errors. This is production-oriented without speculative abstractions.

## Scale by a real need

Add a case study in `src/content/projects.ts` and a corresponding feature page only when there is content worth showing. Add an external API or backend **only** when the site genuinely needs protected secrets, authentication, writes or a server-managed CMS. Do not introduce dependency injection, microservices, complex state management or a monorepo for this scope.

## v8.1 additions

- `src/content/foundry.ts` owns the synthetic fixture; `src/features/home/foundryModel.ts` owns deterministic cleaning, aggregation and ELT/ETL order. Native tests cover validation, replay removal, total preservation and stage order. UI state and the single cleaned-up timer remain in `Foundry.tsx`.
- `src/app/RouteFocus.tsx` mounts inside the route Suspense boundary, so heading focus waits for lazy content. Section jumps share `focusSection` in `navigation.ts`; preference and route helpers remain independent of content.
- Project and Experience pages receive the existing section-navigation callback to restore context when returning Home. Case-section navigation and decision presentation are composed from `DetailUi.tsx`.
- Illustrations accept localized copy and read contained theme palettes from `tokens.css`. They do not fetch data or simulate external operational metrics.
