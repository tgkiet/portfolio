# Third-party dependencies and assets

`package.json` declares direct dependencies; `package-lock.json` records resolved versions. Use `npm ci` for the existing graph. A declared range is not the installed patch version. Review dependency/lock changes intentionally; do not add a UI kit, animation framework or state manager for a small change already supported by this stack.

## Package metadata

The following license identifiers were read from installed package metadata during this audit; they are not a legal opinion or a complete transitive-license review.

| Direct packages | Role | Declared license |
| --- | --- | --- |
| `react`, `react-dom` | UI/runtime | MIT |
| `framer-motion` | Motion for React | MIT |
| `lucide-react` | Icons | ISC |
| `vite`, `@vitejs/plugin-react` | Build/dev tooling | MIT |
| `typescript` | Typechecking | Apache-2.0 |
| `@types/node`, `@types/react`, `@types/react-dom` | Type declarations | MIT |

Check the license files/metadata of the actual installed versions when changing or redistributing dependencies. No root project `LICENSE` file is tracked; dependency licenses do not establish a license grant for the portfolio's own code, content or CV.

## Assets and external services

- The owner-supplied approved CV is `public/CV_Tran_Gia_Kiet.pdf`. Preserve it unless the task authorizes replacement; it is intentionally downloadable.
- The owner-approved Coastal Realism Revision 1.2 kit supplies the five Hero WebPs, four SVGs under `public/assets/coastal/`, favicon and social PNG. The ignored kit is a design input. Runtime assets are checked into `public/`. The prior Foundry social SVG is retained in `docs/assets/social-preview.svg`.
- Weather, Tiki and Experience figures are source-authored HTML/CSS/SVG. No remote stock images, UI kit, bundled webfont or private employer screenshots are used by the current source. System font names/fallbacks do not bundle those fonts.
- GitHub, LinkedIn, research evidence and repository URLs are outbound links. Cloudflare Pages is the owner-confirmed host; no Cloudflare SDK, Pages Functions or backend dependency is present. Runtime data does not come from Weather APIs; the site describes that separate project.
- Skills are optional tools in a developer/agent environment, not application dependencies. Do not assume skill availability, run unverified install commands or copy third-party code/assets under the guise of following guidance. Historical skill provenance is preserved in [the archived skill audit](Archive/SKILLS_AUDIT.md).

External link availability and a full transitive license/supply-chain audit are separate checks; neither is implied by the statements above.
