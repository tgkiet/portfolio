# Architecture

Static React 19/TypeScript application built by Vite 7, using Motion (`framer-motion`) and Lucide React. There is no backend, CMS, database or runtime API fetch. The CV and favicon/social image are static assets; project and employer diagrams are HTML/CSS/SVG illustrations.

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

`navigation.ts` parses `window.location.hash`, safely decodes it and builds `#/...` links. Missing, non-router or undecodable fragments fall back to Home. `useHashRoute.ts` subscribes to `hashchange` and `popstate`, retaining the existing hash route parser. Supported views are:

| Hash | View |
| --- | --- |
| `#/` | Home |
| `#/projects/weather`, `#/projects/tiki` | Project case studies |
| `#/experience/bosch`, `#/experience/sgoddata`, `#/experience/backend` | Role details |
| `#/notes` | Notes index |
| `#/notes/kafka`, `#/notes/quality`, `#/notes/time` | Current articles |
| Unknown route shapes or invalid IDs | Shared not-found view |

`App` handles unknown route shapes; Project, Experience and Note pages guard their own IDs before rendering. The hash strategy predates the current Cloudflare Pages host. Relative Vite assets (`base: './'`) also retain static subpath compatibility; neither hash routing nor that base is a Cloudflare requirement. No router dependency or backend rewrite is used for the route fragment. Browser Back/Forward follows hash history. Language/theme changes retain the route.

Home is imported eagerly. Project, Experience and Notes views use `React.lazy` and Suspense. The Notes index and article share a module. The loading fallback and error boundary surround the route content. `RouteFocus` mounts inside Suspense so heading focus waits for lazy content. If a route fails, the boundary uses the same route-ready focus handler once the localized error renders. Its main landmark also remains a target for the shared skip link. Ordinary secondary-route changes focus `main h1` and scroll to top. Explicit Home sections take priority, followed by valid per-entry history positions, session-seen Homepage entry and first-session Cover entry. Initial Home entry and history restoration preserve ordinary focus. A layout effect positions ready content before paint once per history entry.

`focusSection` focuses a section heading and scrolls the containing section. Home section jumps do not create new hash routes. Project/Experience back links use an app-owned pending section to restore Work/Experience on Home; modified clicks retain their normal link behavior. Notes return to the index or Home. App supplies the skip link to each page's primary content (the original Home H1 beyond the Cover on Home); Header owns the Escape-close mobile menu and focus return.

## Preferences and Introduction

`usePreferences.ts` owns language/theme state. `portfolio-lang` and `portfolio-theme` in localStorage persist preferences; defaults are EN/dark. Effects update `<html lang>`, `data-theme` and the theme-color meta tag. An inline head script applies saved language/light theme before React mounts. Storage helpers catch failures so blocked storage does not crash the app.

`Intro.tsx` is a normal-flow Coastal Cover before `.application-content`, which holds the single Header and existing route-transition wrapper. The Cover stays mounted throughout a Home visit, including reverse scrolling. Explore and the shared skip link focus the original Home H1 and align the Header with the viewport. Ordinary scrolling preserves focus.

The first eligible Cover entry consumes `portfolio-opening-v1` in sessionStorage. This separate key leaves the existing `portfolio-intro` and `portfolio-scroll` values in place. An in-memory guard covers blocked storage in the current document. Welcome, reveal and settled phases share the Cover layout. The greeting scheduler types complete graphemes and cleans up its timer on interruption or unmount. Entry into application content cancels the opening. Reduced motion, including a change during playback, settles it immediately. The decorative sequence never changes scroll position. Artwork readiness controls the image crossfade independently of the greeting and identity timing.

`portfolio-intro=seen` remains compatible with existing sessions. A guarded IntersectionObserver records it only when application content becomes visible, including section jumps; explicit exploration/skip activation also records entry immediately so a quick subsequent navigation cannot outrun the asynchronous observer; mounting the Cover alone does not mark it seen. In-memory state still works when storage is blocked. First ordinary Home entry starts at the Cover; subsequent ordinary entries start at the Header/Homepage. Explicit pending sections override history and session defaults. The app records lightweight per-entry scroll positions in memory using a passive scroll listener; it does not update React or storage on scroll. `pagehide` saves those positions once in sessionStorage (`portfolio-scroll`) for refresh and subsequent history traversal. Native history state retains entry keys without changing route URLs. The app temporarily owns `history.scrollRestoration` because native restoration can run before lazy routes or exit transitions finish; valid positions are applied when content is ready. Positions restore scrolling, not Foundry state across an actual route departure. Blocked session storage can lose refresh restoration; cleared session storage intentionally starts a new introduction.

The Cover uses five approved sharp WebPs and two small blurred derivatives in `public/assets/coastal/background/`. Both pictures share the portrait media query. On an animated first visit, the soft derivative gets high fetch priority and the sharp picture starts concurrently. The soft layer fades when the reveal has begun and the sharp image has loaded. If the sharp image is delayed, the soft layer can remain behind the settled identity. The Cover uses its solid coastal surface while images are unavailable. The initial visible Cover loads eagerly. Settled and reduced-motion entries request the sharp picture alone. Returning directly to the Homepage defers artwork until the Cover is visible. Secondary routes have no Cover. Lettering has a Unicode fallback. Header selects the approved logo variant for its theme. Local design sources stay outside the build.

## Feature state and data

- Foundry owns mode, progress, selected stage, disclosure, running/completion state and a single effect timer. Mode change/reset/unmount cancels the timer. `foundryModel.ts` determines ELT/ETL order, validates/deduplicates the `src/content/foundry.ts` fixture and aggregates city totals. It is a deterministic teaching model, independent of employer/project data.
- Weather owns its selected architecture stage; the four source explanations are localized content. Other diagrams are static semantic illustrations.
- Header owns menu state. No global state abstraction is introduced for these local interactions.

`src/content/index.ts` exports records, inferred ID types, route-ID guards and the `Copy` union. `ui.ts` contains interface copy and Home summaries. Project/Notes/role copy is localized in its own module. `experience.ts` defines the role shape and employer grouping: Home uses `summary`; details use an optional `overview` when prescribed, otherwise the same summary. Research keeps original English titles and localizes date and award labels. Profile facts, CV path and tool names are shared, with localized education range/context as needed.

## Rendering and limits

Section reveals and route transitions use Motion; CSS handles smaller interaction cues. Reduced-motion hooks/media rules preserve content and functionality. Fonts are system stacks; there are no bundled webfonts or remote font requests. Secondary page chunks reduce the eager view set, but no performance score is implied.

Hash routes share the static homepage OG/Twitter preview in `index.html`; React updates document titles per view. This is not route-specific social metadata or evidence of deep search indexing. Add routes or infrastructure only for a concrete approved requirement, using the existing boundaries and [editing guide](EDITING_GUIDE.md).
