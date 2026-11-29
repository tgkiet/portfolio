# Architecture

Static React 19/TypeScript application built by Vite 7, using Motion (`framer-motion`) and Lucide React. There is no backend, CMS, database or runtime API fetch. The CV, coastal Hero imagery, branding and favicon/social image are static assets; project and employer diagrams are HTML/CSS/SVG illustrations.

## Source ownership

| Area | Owns | Keep out |
| --- | --- | --- |
| `src/app/` | Hash route, preferences, title, lazy-page composition and focus orchestration | Project copy and feature-specific transformations |
| `src/components/layout/` | Header/menu and Introduction | Employment facts |
| `src/components/ui/` | Links, reveal, detail composition, not-found and route error UI | Imports from features |
| `src/features/home/` | Home composition, sections and Foundry model/state | Global routing/preferences |
| `src/features/projects/` | Weather/Tiki pages and illustrations; Weather stage selection | Employment records |
| `src/features/experience/` | Role page and semantic workflow figure | Duplicated Home/detail job copy |
| `src/features/notes/` | Notes index and articles | Project or employer state |
| `src/content/` | Typed EN/VI records, facts and synthetic fixture | React, DOM access and hooks |
| `src/styles/` | Tokens and styles by concern | Factual content |

`src/main.tsx` mounts `App` in React StrictMode and imports `src/styles/index.css`. `src/app/App.tsx` is the composition root. Function components and composition are the default; `RouteErrorBoundary` extends React's class API to catch failed route rendering. No Redux, application context store or service/controller framework is needed for this scope.

## Routes and focus

`navigation.ts` parses `window.location.hash`, safely decodes it and builds `#/...` links. Missing, non-router or undecodable fragments fall back to Home. `useHashRoute.ts` subscribes to `hashchange`. Supported views are:

| Hash | View |
| --- | --- |
| `#/` | Home |
| `#/projects/weather`, `#/projects/tiki` | Project case studies |
| `#/experience/bosch`, `#/experience/sgoddata`, `#/experience/backend` | Role details |
| `#/notes` | Notes index |
| `#/notes/kafka`, `#/notes/quality`, `#/notes/time` | Current articles |
| Unknown route shapes or invalid IDs | Shared not-found view |

`App` handles unknown route shapes; Project, Experience and Note pages guard their own IDs before rendering. The hash strategy predates the current Cloudflare Pages host. Relative Vite assets (`base: './'`) also retain static subpath compatibility; neither hash routing nor that base is a Cloudflare requirement. No router dependency or backend rewrite is used for the route fragment. Browser Back/Forward follows hash history. Language/theme changes retain the route.

Home is imported eagerly. Project, Experience and Notes views use `React.lazy` and Suspense; the Notes index/article share a module. The loading fallback and error boundary surround the route content. `RouteFocus` mounts inside Suspense, so heading focus waits for lazy content. After route changes the app focuses `main h1` and scrolls to top. The initial Home visit preserves ordinary focus unless the Intro finishes.

`focusSection` focuses a section heading and scrolls the containing section. Home section jumps do not create new hash routes. Project/Experience back links use an app-owned pending section to restore Work/Experience on Home; modified clicks retain their normal link behavior. Notes return to the index or Home. App supplies the skip link to each page's main target; Header owns the Escape-close mobile menu and focus return.

## Preferences and Introduction

`usePreferences.ts` owns language/theme state. `portfolio-lang` and `portfolio-theme` in localStorage persist preferences; defaults are EN/dark. Effects update `<html lang>`, `data-theme` and the theme-color meta tag. An inline head script applies saved language/light theme before React mounts. Storage helpers catch failures so blocked storage does not crash the app.

`App` records `portfolio-intro=seen` in sessionStorage on the first Home visit, including Home reached from a detail route. Direct detail links are not blocked by Intro. `Intro.tsx` owns the typing timer and cleanup, traps Tab on Skip, accepts Escape and restores focus. Reduced motion displays the full text with a short hold. A ref prevents replay in the mounted app when persistence is unavailable; a later reload may show Intro again if sessionStorage is blocked or cleared.

## Feature state and data

- Home mounts the full-bleed coastal Hero, then the professional introduction and one Foundry instance. Hero buttons use the existing section focus helper for the introduction, Experience and Work. The shared Header uses the Home route to overlay the scene, and both Header and Hero use the shared CV download link.
- Foundry owns mode, progress, selected stage, disclosure, running/completion state and a single effect timer. Mode change/reset/unmount cancels the timer. `foundryModel.ts` determines ELT/ETL order, validates/deduplicates the `src/content/foundry.ts` fixture and aggregates city totals. It is a deterministic teaching model, independent of employer/project data.
- Weather owns its selected architecture stage; the four source explanations are localized content. Other diagrams are static semantic illustrations.
- Header owns menu state. No global state abstraction is introduced for these local interactions.

`src/content/index.ts` exports records, inferred ID types, route-ID guards and the `Copy` union. `ui.ts` contains interface copy and Home summaries. Project/Notes/role copy is localized in its own module. `experience.ts` defines the role shape and employer grouping: Home uses `summary`; details use an optional `overview` when prescribed, otherwise the same summary. Research titles are shared original English titles; only award labels are localized. Profile facts, CV path and tool names are shared, with localized education range/context as needed.

## Rendering and limits

Section reveals and route transitions use Motion; CSS handles smaller interaction cues. Reduced-motion hooks/media rules preserve content and functionality. Fonts are system stacks; there are no bundled webfonts or remote font requests. Secondary page chunks reduce the eager view set, but no performance score is implied.

Hash routes share the static homepage OG/Twitter preview in `index.html`; React updates document titles per view. This is not route-specific social metadata or evidence of deep search indexing. Add routes or infrastructure only for a concrete approved requirement, using the existing boundaries and [editing guide](EDITING_GUIDE.md).
