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
| Accent | `#ffa67a` | `#aa482c` |
| Subtle border | `#3a4e52` | `#becbc5` |

The background is continuous across Home, Research and About. Specialized project illustrations use their own **contained** palettes rather than flipping an entire section theme.

## Type and layout

`src/styles/base.css` defines the font stack with safe system fallbacks. Large headings use tighter letter spacing and controlled line height. Mono is restricted to technical UI labels and metadata. The Home section grid uses a consistent 5:7 editorial relationship on desktop; mobile turns into a natural reading column, not a miniature dashboard. Education prioritizes degree, institution, GPA, then expected 2027.

## Motion

* Motion is used for section reveals, route transitions and the Foundry stage-order change.
* CSS handles project hover depth and small micro-interactions.
* ELT Workbench uses timed state updates with cleanup and an explicit completion status.
* Motion never conceals essential text. Touch visitors can see all content without hover.
* Reduced motion removes nonessential animation and accelerates the demo.
* Never add GSAP or another library unless a required interaction demonstrably cannot be built with CSS or existing Motion.

## UX and quality gates

Navigation to an Experience or project should take one click from Home. Notes remain an independent reading destination. Interactive controls must have focus indicators and readable labels. The foundry Run button, progress and log stay in normal document flow, so they cannot overlap across breakpoints. Keep EN and VI equal in function, not necessarily identical in length.

Motion and visual audit: see `docs/SKILLS_AUDIT.md` and `docs/QA_REPORT.md`.

## v8.1 polish

The editorial grid, continuous page background and peach accent remain the foundation. The interactive Foundry uses semantic theme colors and a real transformation of an explicitly synthetic five-order fixture. Stage inspection remains available without running the demonstration; changing modes or resetting cancels its timer. The raw, clean and grouped views reserve space to reduce movement during processing.

Weather uses a contained teal forecast workspace with a labeled synthetic chart and Telegram delivery. Tiki uses a warm catalog operations surface with URL discovery, storage and offset commit order. Both illustrations are translated, theme-aware and kept in document flow rather than overlapping tilted windows. Preview details are illustrative, with descriptive accessible names; production facts remain in the adjacent project summaries and case studies.

Desktop Selected Work remains compact. At tablet widths each project becomes a single column before the art or prose is squeezed. Mode controls, stages, navigation tools and case-section controls retain 44px or larger touch heights. Motion uses short transform/color transitions and the existing Motion package; no new animation dependency or continuous preview animation is introduced.

## Selective refinement rules

Foundry is pipeline-first. The four visual stages are the primary interface; sample records are disclosed through stage inspection or a native details control. Reset and mode changes close the inspector. The visible Foundry disclaimer is reduced to the discreet “Sample data” / “Dữ liệu minh họa” text. Stage graphics use the actual sample record/group counts; progress is semantic HTML. Stage reorder uses a short position transition, disabled for reduced motion.

Corners are shared tokens: `--radius-panel: 2px` for large panels/artwork and `--radius-control: 4px` for buttons, tabs, summaries and inputs. Preserve square editorial structures; do not add pills or large-radius cards. Hero desktop typography follows the v8 baseline while keeping the wider container. Research hover does not move text, and contact spacing remains compact without reducing its expressive type scale.

## v8.1.1 scoped production refinements

At 620px and below, Hero spacing and Foundry stage tiles are compacted while preserving the visible four-stage sequence, comparison, run/reset and status. Sample records still use the existing stage/disclosure interaction; no new hidden mode or duplicated mobile component is introduced. Controls retain at least 44px height. Important illustration annotations use 11px and commit guidance uses 12px, with Tiki row statuses reflowing below URLs. Desktop rules remain unchanged.

Introduction contains three greeting lines in each language, with no closing slogan. The original typing, Skip/Escape, focus and session behaviors remain. The static homepage social image is `public/social-preview.png` (1200×630), authored from `docs/assets/social-preview.svg` using the existing palette, Arial sans-serif and Georgia italic typography. Hash routes share this homepage preview.

## Experience refinement

Home retains the editorial 5:7 split and grouped timeline: Bosch has one role, SGOD has two. Each linked role has its own title, period, plain internship label and approved technical summary. Company legal names remain secondary to the short brands. Home and detail pages use the same typed job records.

Experience detail pages use semantic, localized workflow figures with visible source/service stages, supporting tools and output branches. Bosch includes Medallion layers and Notebooks/PySpark/SQL; SGOD data separates messaging, storage and replay decisions; backend distinguishes the NestJS application core from speech/search integrations. These are conceptual diagrams using theme tokens, not internal system screenshots. At phone widths the flow becomes vertical; at tablet widths responsibility text becomes a reading column. Panel/control radii stay 2px/4px. Section navigation reuses existing heading-focus behavior.
