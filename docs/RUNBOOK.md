# Runbook: local development, verification and migration

## 1. First run

Use Node.js **22 or newer** and npm.

```bash
npm install
npm run check:content
npm run test
npm run typecheck
npm run dev
```

Vite prints the local URL, normally `http://localhost:5173`. A fresh machine needs internet access to download dependencies. Run `npm run build` and `npm run preview` before deployment. Commit the generated `package-lock.json` after a successful `npm install`.

## 2. Move v8 into the repository with `.git`

**Do not unzip over `.git` or delete the repository directory.**

```bash
cd /path/to/portfolio_inocean
git status
git switch -c upgrade/portfolio-v8
```

Make sure `git status` is clean. If there are changes, commit or stash them **before** migration. Unzip v8 into a different folder, then run from the **unpacked v8 folder**:

macOS or Linux:

```bash
python3 scripts/install_into_repo.py /path/to/portfolio_inocean
```

Windows PowerShell:

```powershell
py scripts\install_into_repo.py "C:\path\to\portfolio_inocean"
```

The script refuses a dirty repository and checks for `.git`. It copies current source, test suite, README, docs and config and removes only the known superseded v6 entry files (`src/App.jsx`, `src/main.jsx`, `src/content.js`, `src/styles.css`, `vite.config.js`). It never enters or replaces `.git`. It may overwrite existing v8 filenames, which is why the clean-tree check matters. It does not remove unrelated or unknown legacy files: review `git status` and any older v5 folders before committing. `package-lock.json` is generated or updated by `npm install` and must be committed after checks pass.

Back in the repo:

```bash
npm install
npm run check:all
npm run dev
git status
```

Review changes, confirm no old preview HTML or accidental assets remain, then:

```bash
git add -A
git commit -m "Refactor portfolio to v8 architecture"
git push -u origin upgrade/portfolio-v8
```

You can open a Pull Request to `main` instead of pushing directly. Retain `.gitignore` and **do not commit `node_modules` or `dist`**.

## 3. Required manual QA

* Mobile: 320 px and 390 px. Tablet: 768 px. Desktop: 1024 px and 1440 px.
* Dark and Light. English and Vietnamese on Home and every detail page.
* ELT and ETL toggle, Run example, progress/log; change mode during a run.
* Navigation, GitHub Pages hash deep links, Back/Forward, resume download.
* First Home visit shows Introduction once per browser session. Skip, keyboard and reduced motion work.
* Weather stage selection; Weather and Tiki content caveats; all three Experience pages; Notes index and articles.
* Focus visibility, tap target sizes, no horizontal scrolling, no overlapping elements.
* Throttle network to check lazy route loading. Check browser console.

## 4. GitHub Pages

1. Ensure the main branch receives the tested version.
2. GitHub repo: **Settings → Pages → Build and deployment → GitHub Actions**.
3. Workflow: `.github/workflows/deploy.yml`, triggered on pushes to `main`.
4. Open the published URL and test `#/projects/weather`, `#/experience/backend`, `#/notes`.

`base: './'` in `vite.config.ts` and hash URLs support subfolder publishing. No separate backend or rewrite rules are needed.

## 5. Troubleshooting

| Symptom | Action |
|---|---|
| `npm` DNS/registry failure | Check the machine's internet/DNS/proxy. Do not mistake this for a source error. |
| `tsc: command not found` | Run `npm install`; TypeScript is a dev dependency. |
| Blank page on GitHub Pages | Inspect the browser console and `base` in Vite; use hash navigation. |
| Older content persists | Hard refresh; verify the deployed commit. |
| Intro appears every visit | `sessionStorage` may be disabled or cleared; this is safe fallback behavior. |
| Layout shifts after changing language | Inspect translated text length and mobile breakpoints. |
| A project claim looks questionable | Check `docs/CONTENT_SOURCES.md` before editing or publishing. |

## 6. Rollback

The migration creates no commits on its own. If you are on a clean upgrade branch and want to discard it, switch back to `main` or your prior branch. Never use `git clean -fd` without reviewing untracked files first.
