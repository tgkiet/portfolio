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
- The owner approved the Coastal Background V2 master, AI-generated sunrise artwork inspired by Ly Son. The scene is not a documentary photograph. Five WebPs ship byte for byte from the kit. Both mobile variants enlarge the same portrait crop, so their original detail is limited by the landscape master.
- Revision 1.2 supplies the four unchanged Ocean Signature/name/orbit runtime SVGs and favicon. The 1200×630 social PNG combines those approved marks with the V2 master. The editable composition, retained branding sources and SHA-256 inventory live in the ignored `.design-input/coastal-design-kit/`. No photographer attribution or separate artwork license is documented. `docs/assets/social-preview.svg` remains the historical Foundry preview.
- Weather, Tiki and Experience figures are source-authored HTML/CSS/SVG. No remote stock images, UI kit, bundled webfont or private employer screenshots are used by the current source. System font names/fallbacks do not bundle those fonts.
- GitHub, LinkedIn, research evidence and repository URLs are outbound links. Cloudflare Pages is the owner-confirmed host; no Cloudflare SDK, Pages Functions or backend dependency is present. Runtime data does not come from Weather APIs; the site describes that separate project.
- Skills are optional tools in a developer/agent environment, not application dependencies. Do not assume skill availability, run unverified install commands or copy third-party code/assets under the guise of following guidance. Historical skill provenance is preserved in [the archived skill audit](Archive/SKILLS_AUDIT.md).

External link availability and a full transitive license/supply-chain audit are separate checks; neither is implied by the statements above.

## Coastal welcome derivatives

These two runtime WebPs were produced from the approved sharp exports with Pillow Lanczos downsampling, then Gaussian blur and WebP quality 62. The welcome uses the same art direction and scoped tint as the approved Cover. The five sharp files and the canonical kit retain their original bytes.

| Runtime file | Approved source | Dimensions | Blur radius | Bytes | SHA-256 |
| --- | --- | --- | --- | --- | --- |
| `hero-soft-desktop.webp` | `hero-desktop-1672.webp` | 360 × 203 | 2.5 px | 2,488 | `2d1085f4b460004de7815ea3d1e7f9902101013f0ba06bd30da2592dfdb1d819` |
| `hero-soft-mobile.webp` | `hero-mobile-941.webp` | 240 × 427 | 5 px | 2,430 | `b3f17f8b88ec4b4080a038113650380385665cc19b2c95df4ae11714c77c48de` |
