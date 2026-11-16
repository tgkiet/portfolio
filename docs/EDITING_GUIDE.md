# How to edit every part of the website

The source of truth for written content is **`src/content/`**. Edit the English and Vietnamese versions together. The UI should not contain repeated copies of project facts.

| Website area | Edit this source | Important fields |
|---|---|---|
| Name, email, LinkedIn, GitHub, university, GPA and CV path | `src/content/profile.ts` | `profile.*`, `profile.education` |
| Navigation, intro and Hero | `src/content/ui.ts` | `ui.en.hero`, `ui.vi.hero`, `intro`, `nav` |
| ELT Workbench labels and feedback | `src/content/ui.ts` | `ui.en.foundry`, `ui.vi.foundry` |
| Home project summaries | `src/content/ui.ts` | `work.weather`, `work.tiki` and body copy |
| Weather case study | `src/content/projects.ts` | `projects.weather.en/vi`, `stages`, `quality`, `serving`, `limitations`, `stats` |
| Tiki case study | `src/content/projects.ts` | `projects.tiki.en/vi`, `steps`, `decisions`, `limitations` |
| Work history and role pages | `src/content/experience.ts` | `jobs.bosch`, `jobs.sgoddata`, `jobs.backend` |
| Papers and HUIT prize evidence | `src/content/research.ts` | `research[]` title, venue, date, official evidence URL |
| About and education section | `src/content/ui.ts`, `src/content/profile.ts` | `about`, `education` |
| Tools by practical use | `src/content/toolkit.ts`, `src/content/ui.ts` | `toolGroups`, `ui.en/vi.about.groups` |
| Notes text and article list | `src/content/notes.ts` | `notes.kafka`, `notes.quality`, `notes.time` |
| Footer text | `src/content/ui.ts`, `src/content/profile.ts` | `contact` and contact links |
| Color, typography, spacing | `src/styles/tokens.css`, `base.css` | Theme variables, global type |
| Main grid and section rhythm | `src/styles/home.css` | `.split`, `.section`, `.about-content` |
| Work previews | `src/features/projects/Artwork.tsx`, `src/styles/projects.css` | Layout, SVG, mockup illustration |
| Foundry behavior | `src/features/home/Foundry.tsx`, `foundryModel.ts`, `src/styles/foundry.css` | Stage order, cleaning, aggregation, timings |
| Foundry sample records | `src/content/foundry.ts` | Synthetic orders; update totals/feedback in both languages and the model tests together |
| Project illustration labels | `src/content/ui.ts` | `ui.en/vi.artwork`; keep sample-chart and illustration labels explicit |
| Mobile and reduced motion | `src/styles/responsive.css` | Viewport rules and motion fallback |
| Resume download | `public/Tran_Gia_Kiet_CV.pdf` | Replace with the same filename |
| Favicon | `public/favicon.svg` | Vector icon |

### Editing workflow

1. Update the appropriate content records in **both languages**.
2. Run `npm run check:content` and `npm run test`.
3. Preview EN/VI and dark/light on 320 px, 390 px and desktop.
4. Run `npm run typecheck` and `npm run build` after dependencies are installed.
5. Commit. Avoid modifying markup to change ordinary copy.

### Factual care

* Weather's 52 locations are **query coordinates**, not 52 independent observation stations.
* PM2.5 derives from model forecasts; retain the limitation text.
* 32 dbt tests and the 1.8M record mart are project/CV claims, not live telemetry.
* Tiki belongs to the SGOD internship. Do not publish raw engineering diaries, secrets or internal logs.
* Show **Bosch** as the employer name and keep exact dates from CV.
* The Back End Developer role is from user-supplied LinkedIn screenshots, not the original CV.
* Research titles and award evidence should be quoted exactly from the CV.

### Examples

To change the Weather Home caption, edit the `work.weatherBody` field in **`ui.en` and `ui.vi`**. To change a Weather architecture stage, edit **both `projects.weather.en.stages` and `projects.weather.vi.stages`** and preserve four stages. To add a Notes article, add one localized key in `notes.ts`; the Notes index displays it automatically, and the hash route is `#/notes/<key>`.
