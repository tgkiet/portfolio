# Portfolio v8 design system

Visual foundation: approved **Data Foundry, Design Review 09**. This document captures the current product, not a proposal to replace it.

## Design language

A personable editorial portfolio with a clear engineering signature. The ELT Workbench is the primary interactive moment. Project artwork helps visitors understand how the Weather and Tiki work is used. Experience and research remain calm, readable and factual. Avoid artificial dashboard numbers, excessive badges, decorative slash/dash labels, neon gradients, random 3D objects and oversized clipped text.

## Tokens

Edit `src/styles/tokens.css`, not scattered inline colors.

| Role | Dark | Light |
|---|---|---|
| Background | `#111d22` | `#f3f1e9` |
| Main text | `#f1f4eb` | `#1c3033` |
| Secondary text | `#aab9b9` | `#4f6465` |
| Accent | `#ffa67a` | `#b55133` |
| Subtle border | `#3a4e52` | `#becbc5` |

The background is continuous across Home, Research and About. Specialized project illustrations use their own **contained** palettes rather than flipping an entire section theme.

## Type and layout

`src/styles/base.css` defines the font stack with safe system fallbacks. Large headings use tighter letter spacing and controlled line height. Mono is restricted to technical UI labels and metadata. The Home section grid uses a consistent 5:7 editorial relationship on desktop; mobile turns into a natural reading column, not a miniature dashboard. Education prioritizes degree, institution, GPA, then expected 2027.

## Motion

* Motion library is used only for section reveal and route transition.
* CSS handles project hover depth and small micro-interactions.
* ELT Workbench uses timed state updates with cleanup and an explicit completion status.
* Motion never conceals essential text. Touch visitors can see all content without hover.
* Reduced motion removes nonessential animation and accelerates the demo.
* Never add GSAP or another library unless a required interaction demonstrably cannot be built with CSS or existing Motion.

## UX and quality gates

Navigation to an Experience or project should take one click from Home. Notes remain an independent reading destination. Interactive controls must have focus indicators and readable labels. The foundry Run button, progress and log stay in normal document flow, so they cannot overlap across breakpoints. Keep EN and VI equal in function, not necessarily identical in length.

Motion and visual audit: see `docs/SKILLS_AUDIT.md` and `docs/QA_REPORT.md`.
