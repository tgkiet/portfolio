# FINAL IMPLEMENTATION PLAN — Portfolio content alignment to Data Engineer CV

**Reviewed:** 2026-11-18  
**Mode:** Content-only update to the existing React + TypeScript + Vite portfolio, starting from the latest `main` after Experience redesign. **NO redesign, NO new feature, NO dependency change.**  
**Implementation authority:** This plan decides the editorial content. Codex implements it faithfully; it must not devise a new branding, narrative, visual design or fabricated claim.

## 0. Source of truth and review boundaries

This specification was cross-checked against:

1. Owner's current **`DataEngineer_TranGiaKiet.tex` and `DataEngineer_TranGiaKiet.pdf`**, whose visible content and embedded links agree on the relevant facts below. The PDF has one page.
2. Owner's explicit decision that the latest approved resume PDF is already placed in the local repository at **`public/CV_Tran_Gia_Kiet.pdf`**. **Use this exact name and update the links.** Do not require or rename it to `Tran_Gia_Kiet_CV.pdf`.
3. Owner-approved **Experience redesign** subsequently merged as `4d5b384`: Bosch is one employer/role; SGOD is one employer with two roles; role labels can be a concise job title plus a separate **Internship** badge. EN/VI content is shared between Home and role details. Do not undo that redesign.
4. Older, user-provided **v8 source snapshot** for material intentionally omitted from the one-page CV (especially **STAIS 2025 SPD-GAN**, SGOD Back End Developer, Tiki and engineering notes). This old snapshot is corroboration only, **not a replacement for current `main`**.

**Verification limitation:** The current private GitHub source and live JavaScript-rendered site could not be inspected directly in this review. Therefore, paths below are historical/likely candidates, not assurances of the current tree. Codex must inspect `main` and map these exact decisions to the actual typed content fields. If content is already correct, leave it unchanged. If the current source conflicts with an owner-confirmed portfolio-only fact not resolved here, report rather than invent a resolution.

**Authority order:** New CV for facts it explicitly lists; owner-confirmed previous portfolio facts for information omitted from CV; current approved portfolio source for all other legitimate information. The absence of a role, publication or feature in the one-page CV **is not evidence to delete it**.

## 1. Non-negotiable preservation constraints

- Position **Data Engineer** as the primary personal brand; keep **Analytics Engineering, Data Analytics, BI and Backend** visible where relevant.
- Retain current DOM structure, grid, section order, navigation, hash routes, responsive layout, all four-stage interactive Data Foundry states, case-study diagrams, Introduction, animations, reduced-motion behavior, keyboard/focus logic, dark/light palettes, EN/VI toggle, social-preview design and visual assets.
- No new sections, pages, components, cards, metrics, charts, dependencies or software architecture unless fixing an existing functional regression is strictly necessary.
- Retain both selected project case studies: Weather and Tiki; retain all **three** role details: Bosch, SGOD Data Engineer, SGOD Back End Developer; retain all current Engineering Notes and their source technical details.
- Retain **four** research/honor entries: STAIS 2026, STAIS 2025, AIKING 2025, HUIT 2024, with correct distinct keys and source links.
- Do not claim exactly-once Kafka execution, measured performance gains, unspecified company impact, backend scale, verified forecast accuracy, confidential Bosch data, or STAIS 2026 award not claimed in CV.
- Do not add the CV's **phone number** as a new public web field just because it appears in the resume. Preserve existing contact presentation.
- No committing, pushing, merging, releasing or deploying. Do not change Cloudflare Pages settings/workflows, or turn on GitHub Pages.

## 2. Canonical facts (exact content provenance)

### Identity and skills — new CV

- Name: **Tran Gia Kiet / Trần Gia Kiệt**; location Ho Chi Minh City.
- Primary personal brand: **Data Engineer**.
- CV's professional focus: ELT, streaming pipelines, multi-source ingestion, analytics-ready datasets, data orchestration, transformation, data quality and reliability.
- **Programming/Processing:** Python, SQL, PySpark, pandas, psycopg2.
- **Data Engineering:** ELT/ETL, Kafka, Airflow, dbt, Data Lakehouse, Data Modeling, Medallion Architecture.
- **Databases/Platforms:** PostgreSQL, MongoDB, MinIO, Microsoft Fabric, Azure SQL Database.
- **BI/Automation/Tools:** Power BI, Apache Superset, Power Automate, Docker, Git, Linux, Selenium.
- Existing verified backend tools NestJS, gRPC, Elasticsearch and Speech-to-Text remain legitimate portfolio skills. English (B1–B2) and soft skills are in the CV but **do not require a new UI**.

### Bosch — new CV plus existing approved Experience

- Employer: **Bosch Global Software Technologies Vietnam (BGSV)**; visual short brand `Bosch` may remain if full legal employer is accessible in the existing company detail/metadata.
- Employment: **August 2026 – Present**; **Data Analyst Intern (Audit & Metric)** in CV. In the approved portfolio UI, preserve equivalent `Data Analyst (Audit - Metric)` + distinct `Internship` indicator if already used. **Do not turn internship into a full-time role or create a duplicate role.**
- Automated **Microsoft Fabric ELT** from **SharePoint and Azure SQL Database** into **Lakehouses**, organized in **Medallion (Bronze/Silver/Gold)**; existing verified **Dataflow Gen2** is retained.
- **SQL** for validation and query optimization.
- **PySpark-based ETL** in **Fabric Notebooks**, extracting/transforming **tables underlying a semantic model** (do not claim building the semantic model).
- **Fabric pipelines + Power Automate** for submission tracking.
- Defect analysis and maintenance of dashboards for monthly reporting. Do not imply authoring Power BI dashboards unless the current verified source independently supports that.

### SGOD — CV plus previous owner-approved site

- Employer: **SGOD Solution And Technology Company Limited**. One grouped employer with two positions; overall grouped period **March 2025 – March 2026**.
- **Data Engineer:** **September 2025 – March 2026**. CV calls it `Data Engineer Intern`; preserve an equivalent current UI `Data Engineer` + `Internship` indicator if that is the approved layout. Python/Selenium finds Tiki product URLs/extracts details; Kafka pipeline; metadata in MongoDB, images in MinIO; manual offset commits, URL dedup and MongoDB upserts help recoverable retries. Kafka rebalance and replay remain explained without an exactly-once guarantee.
- **Back End Developer:** **March 2025 – August 2025**, internship. Voice-search microservice, NestJS, STT, Elasticsearch, HTTP/gRPC, Clean/Hexagonal Architecture. **Purposefully omitted from the short DE CV; keep it in full on portfolio.**
- CV's `September 2025 – March 2026` SGOD employer line applies to the **selected Data Engineer position**, not the combined company tenure.

### Weather — new CV plus existing architecture/caveats

- Official project name **Vietnam Weather & Air Quality Analytics Platform**; project-specific role **Data & Analytics Engineer** (do NOT globally replace it with Data Engineer).
- **March 2026 – June 2026**, repo `https://github.com/tgkiet/air-quality-weather-meteo`.
- Dockerized **Airflow + PostgreSQL + dbt** ELT, hourly forecasts across **52 query locations** (older verified breakdown: 30 Hanoi, 22 HCMC), **1.8M-record analytics mart** as a reported historical/project snapshot, **32 dbt tests**, Apache Superset.
- Telegram bot: **24-hour weather and modeled PM2.5 forecasts, saved locations, daily alerts, freshness checks and notification deduplication**.
- Preserve prior source details: Open-Meteo, Bronze JSONB, Silver incremental dbt, Gold join, retry/upsert behaviors, on-demand bot query, timezone handling, backfill constraints, actual alert-rule caveats, CAMS-based modeled PM2.5 and possibility of shared grid cells. **52 locations are queries, not 52 monitoring stations; 1.8M is not a live counter.**

### Education — new CV

- **University of Transport Ho Chi Minh City (UTH)**; Bachelor of Data Science.
- **September 2023 – March 2027 (Expected)**; **GPA 3.75/4.00**. Replace outdated `3.73`, generic graduation year when a more precise date is shown, and other obsolete GPA/date strings.

### Research and honors — combined sources, exactly four

1. **STAIS 2026**, **October 2026**: `EG-cDAGAN: Epsilon-Greedy Difficulty-Aware Curriculum Learning for Conditional Image Generation` — `International Conference on Smart Technology Applications for Next-generation Industry, Smart City, and Sustainable Development`. New CV proceedings PDF **p. 57**: `https://drive.google.com/file/d/1UK7NdSjTFGZviwvW9CSVm-Tg2hyG3L2G/view`.
2. **STAIS 2025**, **September 2025**: `A Study on Difficulty Adjustment Solutions for the Discriminator in Generative Models (SPD-GAN)` — verified in older v8 portfolio source as `National Scientific Conference STAIS, Proceedings p. 114`. Keep legacy evidence URL: `https://drive.google.com/file/d/1T0l5VWB7Ygeo8yexUb9gzhjbMeCTL92i/view`.
3. **AIKING 2025**, **July 2025**: `Applying Machine Learning to Optimize Online Credit Transaction Fraud Detection` — `Scientific Conference AIKING: Shaping the Future`, proceedings **p. 398**: `https://drive.google.com/file/d/1eZ-oPYY1l1mS3XmeyZMAalcD21ptIior/view`.
4. **HUIT 2024**, **August 2024**: **Third Prize / Giải Ba**, `Applying Blockchain in Food Traceability`, `8th Conference on Food Safety and Food Security`. New CV's direct certificate link: `https://drive.google.com/file/d/12CBoaIlmaeWJiF1ZY4lmaEVhLI_7jrzn/view` (prefer this to the older folder link).

The 2026 STAIS paper appears only in the new CV; the 2025 STAIS paper appears in the older approved portfolio. They are **separate publications**. The PDF/LaTeX contain source URLs, but external Google Drive file availability was not independently established by this review. If current site has additional legitimate evidence links, preserve them unless they are broken or superseded.

## 3. Exact content changes (EN / VI)

### A. Hero / global primary branding

- Change ONLY the main role label to **`Data Engineer`**, consistently in the EN/VI hero and other **global identity** strings. Keep existing visual `h1` lines, CTA texts, Foundry, motion and typography.
- **Hero eyebrow EN:** `TRAN GIA KIET · DATA ENGINEER`
- **Hero eyebrow VI:** `TRẦN GIA KIỆT · DATA ENGINEER`
- **Hero body EN:** `I'm Gia Kiet. I build pipelines that turn raw inputs into reliable, analytics-ready datasets. My work spans Kafka streaming, Airflow orchestration, dbt transformation, and Microsoft Fabric with PySpark and SQL, connecting data engineering with analytics and BI.`
- **Hero body VI:** `Mình là Gia Kiệt. Mình xây dựng pipeline để chuyển dữ liệu thô thành dữ liệu đáng tin cậy cho phân tích. Công việc của mình gồm Kafka cho streaming, Airflow để điều phối, dbt để biến đổi dữ liệu và Microsoft Fabric với PySpark, SQL; đồng thời kết nối Data Engineering với phân tích và BI.`
- Preserve any separate current-employer/location indicator if it already exists. Do not add a duplicate employer claim to the hero body. Preserve project-specific `Data & Analytics Engineer` titles.

### B. About / education

- **About body EN:** `I'm studying Data Science at the University of Transport Ho Chi Minh City. I focus on data ingestion, transformation, quality and reliability, while keeping analytics, dashboards and the people who use them in view.`
- **About body VI:** `Mình đang học ngành Khoa học Dữ liệu tại Trường Đại học Giao thông Vận tải TP. Hồ Chí Minh. Mình tập trung vào thu thập, biến đổi, kiểm tra chất lượng và độ tin cậy của dữ liệu, đồng thời quan tâm đến phân tích, dashboard và người sử dụng kết quả.`
- **Education range EN:** `September 2023 – March 2027 (Expected)`.
- **Education range VI:** `09/2023 – 03/2027 (dự kiến)`.
- **GPA:** `3.75/4.00` in both languages, to match the actual CV (do not convert to `3,75/4,00` if it needlessly complicates parity). Keep existing education label and card layout. Do not duplicate `Expected` if the renderer already appends it.

### C. Four existing Tools/Skills groups

**Keep four groups, cards, order, section intro and visual layout.** Populate with verified skills (this categorization is editorial, not a skill-rating claim):

1. **Pipelines and orchestration / Pipeline và điều phối**  
   Tools: `Python · Apache Kafka · Apache Airflow · Selenium · psycopg2 · Power Automate`  
   EN context: `Ingestion, streaming, ELT/ETL and workflow automation`  
   VI context: `Thu thập dữ liệu, streaming, ELT/ETL và tự động hóa quy trình`.
2. **Transformation and analytics / Biến đổi và phân tích**  
   Tools: `SQL · PySpark · pandas · dbt · Power BI · Apache Superset`  
   EN context: `Data modeling, transformation, data validation and BI`  
   VI context: `Mô hình hóa, biến đổi, kiểm tra dữ liệu và BI`.
3. **Data platforms and storage / Nền tảng và lưu trữ dữ liệu**  
   Tools: `Microsoft Fabric · Azure SQL Database · PostgreSQL · MongoDB · MinIO`  
   EN context: `Data Lakehouse, Medallion Architecture, relational and object storage`  
   VI context: `Data Lakehouse, kiến trúc Medallion, lưu trữ quan hệ và lưu trữ đối tượng`.
4. **Development and services / Phát triển và dịch vụ**  
   Tools: `NestJS · gRPC · Elasticsearch · Docker · Git · Linux`  
   EN context: `Backend integrations and engineering workflow`  
   VI context: `Tích hợp backend và quy trình phát triển phần mềm`.

Do not add meters, proficiency levels, skill counts or a new Skills page. Do not delete the already approved supporting/backend technologies.

### D. Home Experience — preserve approved grouped timeline

- Do not change employer grouping, role count, links, badges or diagram structure. Preserve the currently approved editorial section title/heading unless it explicitly misidentifies the primary personal brand; **do not replace it just for novelty**.
- **Experience intro EN:** `From backend services and Kafka-based Tiki ingestion at SGOD to Fabric Lakehouse, PySpark transformation and quality-metric workflows at Bosch.`
- **Experience intro VI:** `Từ dịch vụ backend và pipeline thu thập Tiki qua Kafka tại SGOD đến Fabric Lakehouse, biến đổi dữ liệu với PySpark và xử lý chỉ số chất lượng tại Bosch.`
- **Bosch Home summary EN:** `Fabric ELT from SharePoint and Azure SQL Database into Lakehouses; PySpark ETL in Notebooks, SQL validation, Power Automate submission tracking and monthly reporting.`
- **Bosch Home summary VI:** `ELT trên Fabric từ SharePoint và Azure SQL Database vào Lakehouse; ETL bằng PySpark trong Notebooks, kiểm tra dữ liệu bằng SQL, theo dõi nộp dữ liệu qua Power Automate và báo cáo hằng tháng.`
- **SGOD Data Engineer Home summary:** preserve the already approved EN/VI summary if it covers Selenium/Python → Kafka → MongoDB/MinIO and retry-safe persistence; otherwise:  
  EN: `Built a Python/Selenium-to-Kafka collection pipeline for Tiki, with MongoDB metadata and MinIO images; used manual offset commits, URL deduplication and upserts for recoverable retries.`  
  VI: `Xây dựng pipeline Tiki bằng Python/Selenium và Kafka, lưu metadata trong MongoDB và ảnh tại MinIO; áp dụng manual offset commit, loại trùng URL và upsert để hỗ trợ xử lý lại.`
- **SGOD Backend Home summary:** preserve approved existing content unless a verified technical error is found.
- **Titles:** do not forcibly change approved `Data Analyst (Audit - Metric) · Internship` into a new single-line `Data Analyst Intern (Audit & Metric)`, nor `Data Engineer · Internship` into `Data Engineer Intern`, simply to match CV typography. Those representations describe the **same verified role**, and the approved UI hierarchy takes precedence. Dates: Bosch `Aug 2026 – Present`; SGOD DE `Sep 2025 – Mar 2026`; SGOD Backend `Mar 2025 – Aug 2025`; SGOD employer overall `Mar 2025 – Mar 2026`.

### E. Bosch role detail — keep THREE current responsibilities and diagram geometry

Preserve section navigation, overview, scope/confidentiality disclaimer, active role badge and EN/VI structured records. Update the content of the existing three sections:

**1. EN title:** `ELT ingestion and Lakehouse`  
**EN body:** `Built automated Microsoft Fabric ELT pipelines, including Dataflow Gen2 workflows, to ingest data from SharePoint and Azure SQL Database into Lakehouses organized with Bronze, Silver and Gold layers.`  
**VI title:** `Thu thập ELT và Lakehouse`  
**VI body:** `Xây dựng pipeline ELT tự động trên Microsoft Fabric, gồm các luồng Dataflow Gen2, để nạp dữ liệu từ SharePoint và Azure SQL Database vào Lakehouse theo ba lớp Bronze, Silver và Gold.`

**2. EN title:** `PySpark transformation and SQL`  
**EN body:** `Built a PySpark-based ETL pipeline in Fabric Notebooks to extract and transform data from tables underlying a semantic model. Used SQL for data validation and query optimization.`  
**VI title:** `Biến đổi với PySpark và SQL`  
**VI body:** `Xây dựng pipeline ETL bằng PySpark trong Fabric Notebooks để trích xuất và biến đổi dữ liệu từ các bảng nền của một semantic model. Sử dụng SQL để kiểm tra dữ liệu và tối ưu truy vấn.`

**3. EN title:** `Submission tracking and reporting`  
**EN body:** `Integrated Fabric pipelines with Power Automate for submission tracking. Conducted defect analysis and maintained dashboards for monthly quality-metric reporting.`  
**VI title:** `Theo dõi nộp dữ liệu và báo cáo`  
**VI body:** `Tích hợp các pipeline Fabric với Power Automate để theo dõi việc nộp dữ liệu. Thực hiện phân tích defect và duy trì dashboard phục vụ báo cáo chỉ số chất lượng hằng tháng.`

- **Overview EN:** `Data Analyst internship focused on Fabric ELT, PySpark transformation, data validation and quality-metric reporting.`
- **Overview VI:** `Kỳ thực tập Data Analyst tập trung vào ELT trên Fabric, biến đổi dữ liệu với PySpark, kiểm tra dữ liệu và báo cáo chỉ số chất lượng.`
- Ensure stack/context covers Microsoft Fabric, Dataflow Gen2, SharePoint, Azure SQL Database, Lakehouse, Medallion layers, Fabric Notebooks, PySpark, SQL and Power Automate. Keep current visual positions/sizing. Update diagram **text labels only if stale**, with conceptual relationship `SharePoint + Azure SQL Database → Fabric ELT/Dataflow Gen2 and Notebooks/PySpark → Lakehouse Bronze/Silver/Gold → SQL checks/reporting; Fabric pipelines + Power Automate for submission tracking`. This is a high-level overview, **not an assertion of a single mandatory production execution sequence**. No invented integration mechanism, DAX, measured optimization or confidential internal facts.

### F. SGOD details and Tiki — preserve

- Keep `/experience/sgoddata`, `/experience/backend`, Tiki case study, links, architecture illustrations, four-section SGOD detail structure and trade-offs. Do not rewrite them for stylistic preference.
- Targeted factual fixes only, if current string contradicts Canonical facts in §2.
- On Kafka wording, explain manual commits and upserts as **replay-aware persistence**; do not imply they prevent all duplicate processing or guarantee exactly-once delivery.
- SGOD Backend is kept even though the CV does not list it.

### G. Selected Work — Weather and Tiki

- Full **Weather case-study name EN:** `Vietnam Weather & Air Quality Analytics Platform`.
- Full **Weather case-study name VI:** `Nền tảng Phân tích Thời tiết & Chất lượng không khí Việt Nam`.
- In the compact Home card, use the full name **only if the existing layout supports it without style changes**; otherwise preserve the current concise Home title and ensure the detail heading/title reflects the CV. No new UI and no truncating title through CSS hacks.
- **Weather Home summary EN:** `Hourly Airflow–PostgreSQL–dbt ELT across 52 query locations, a reported 1.8M-record analytics mart, 32 dbt tests, Superset dashboards and a Telegram bot with 24-hour forecasts.`
- **Weather Home summary VI:** `ELT theo giờ với Airflow, PostgreSQL và dbt tại 52 tọa độ truy vấn; mart phân tích 1,8 triệu bản ghi đã báo cáo, 32 dbt tests, dashboard Superset và bot Telegram dự báo 24 giờ.`
- Keep `March 2026 – June 2026`, project-specific label `Data & Analytics Engineer`, source repo and all Tiki artwork/content/routes.

### H. Weather detail — enhance facts inside existing slots

- **Detail intro EN:** `A Dockerized Airflow, PostgreSQL and dbt ELT platform turning hourly weather and modeled PM2.5 forecasts for 52 query locations into analytics-ready data, Superset dashboards and Telegram updates.`
- **Detail intro VI:** `Nền tảng ELT chạy trong Docker với Airflow, PostgreSQL và dbt, chuyển dự báo thời tiết và PM2.5 theo mô hình tại 52 tọa độ truy vấn thành dữ liệu phục vụ phân tích, dashboard Superset và cập nhật qua Telegram.`
- **Gold/output paragraph EN:** `The Gold analytics mart brings together prepared weather and air-quality forecasts; the project CV reports approximately 1.8 million records as a historical snapshot, not a live counter.`
- **Gold/output paragraph VI:** `Mart phân tích ở lớp Gold kết hợp dữ liệu dự báo thời tiết và chất lượng không khí đã được xử lý; CV của dự án ghi nhận khoảng 1,8 triệu bản ghi tại một thời điểm, không phải bộ đếm thời gian thực.`
- Add or incorporate that Gold paragraph into **existing content** without deleting the actual time-key joins, quality caveats, or other correct Gold details. No new visual card/metric.
- **Telegram EN:** `The Telegram bot provides 24-hour weather and modeled PM2.5 forecasts, saved locations and daily alerts, with data freshness checks and notification deduplication.`
- **Telegram VI:** `Bot Telegram cung cấp dự báo thời tiết và PM2.5 theo mô hình trong 24 giờ, lưu địa điểm và gửi cảnh báo hằng ngày, có kiểm tra độ mới dữ liệu và loại trùng thông báo.`
- Existing on-demand lookup, periodic briefing, alert thresholds, Superset and source-stage descriptions stay unless wrong.
- **Preserve ALL THREE existing stat slots**, where present: `52 query locations`, `32 dbt tests`, and `Hourly scheduled ingestion`. **Do not remove the valid Hourly stat merely to add 1.8M**; the 1.8M metric already appears in Home summary and existing Gold/limitations copy.
- Preserve all source provenance and caveats in EN/VI: 52 coordinates ≠ physical stations; PM2.5 is modeled forecast, not measured air quality; CAMS-grid overlap; historical backfill and data freshness limitations; 1.8M is a reported snapshot rather than live metrics. No guaranteed alert delivery/SLA.

### I. Research & Honors — exactly FOUR entries

- Keep existing timeline/list layout, full original English paper titles in both EN/VI, awards and URLs from §2. Order **Oct 2026 → Sep 2025 → Jul 2025 → Aug 2024**.
- **Section intro EN:** `Three conference papers and one award, with original titles and supporting proceedings or certificate.`
- **Section intro VI:** `Ba bài báo hội nghị và một giải thưởng, kèm tên công trình gốc cùng minh chứng từ kỷ yếu hoặc giấy chứng nhận.`
- Suggested stable record IDs: `stais-2026`, `stais-2025`, `aiking-2025`, `huit-2024`; ensure unique keys especially because STAIS appears twice. Do not add new layout or create a fifth record.
- HUIT should display `Third Prize` / `Giải Ba`, and its certificate URL from the CV. Do not infer a STAIS 2026 award from any other person's social posts.

### J. SEO/social metadata, README and CV asset

**Global identity text only** (preserve current OG preview appearance, URL and dimensions):

- `<title>` and `og:title`: `Tran Gia Kiet | Data Engineer`.
- `meta description`: `Portfolio of Tran Gia Kiet, Data Engineer. ELT and streaming pipelines, Microsoft Fabric, PySpark, Airflow, dbt, Kafka, analytics and BI.`
- `og:description`: `Data engineering projects, streaming pipelines, Microsoft Fabric experience, analytics and engineering notes.`
- Twitter title/description, if present: equivalent content to above; retain Twitter image tags, canonical URL, deployed favicon and links.
- Only if current editable **social-preview.svg** and final PNG display the *outdated personal title* as text, edit **that text alone** and regenerate with identical colors/geometry/size (1200×630), then visually compare. Otherwise do not touch the image.
- README opening description: `Personal portfolio for Tran Gia Kiet, a Data Engineer working across ELT, streaming, analytics engineering and BI. Built with React, TypeScript and Vite.` Retain all meaningful project/documentation/architecture notes, and do not alter deployment configuration. Historical QA reports must remain historical.

**Mandatory exact CV path:**

1. The owner placed the latest CV at **`public/CV_Tran_Gia_Kiet.pdf`**. Keep this filename unchanged; this is the only authoritative downloadable resume.
2. Check its **actual bytes**, not just its name: it must be a valid PDF whose text contains `Data Engineer`, `3.75/4.00`, `March 2027`, `Azure SQL Database`, `Power Automate`, `EG-cDAGAN`, `1.8M` and `32 dbt tests`.
3. Update all runtime links/download buttons, typed profile records, tests and current docs referring to any older PDF name (e.g. `public/Tran_Gia_Kiet_CV.pdf`, `/Tran_Gia_Kiet_CV.pdf`) so the **new CV is served at `/CV_Tran_Gia_Kiet.pdf`** at the Cloudflare domain root. Preserve button labels, download/open behavior and appearance.
4. Check `git grep` for stale active asset references, including `Tran_Gia_Kiet_CV`, `DataEngineer_TranGiaKiet` and `CV_Tran_Gia_Kiet`. Do not rewrite old historical QA reports merely to remove historical filenames.
5. **Only after new PDF and references are verified**, remove outdated public resume PDF(s) if no longer used. Do not remove unrelated PDF evidence.
6. Verify `dist/CV_Tran_Gia_Kiet.pdf` exists after build and that both opening and downloading from the **built preview** work. If the correct new PDF is missing/wrong, **STOP CV migration, report as blocker and do not quietly serve an old CV under a new name**. Other independent content work may still proceed, but report it as incomplete.

## 4. Implementation procedure for Codex

1. Check branch and clean baseline (`git branch --show-current`, `git status --short`). Work only on the owner's new feature branch created from up-to-date `main`. Never checkout/rebase without permission.
2. Inspect **actual current repository files** and `AGENTS.md`, relevant content records/components, tests, README and existing downloadable CV path. Build a short mapping of current fields to this plan. **No open-ended design brainstorming or copywriting.**
3. Apply the changes above with the smallest safe diff, primarily in shared `src/content/` and existing `index.html`/README/test files. Historical likely paths include `profile.ts`, `ui.ts`, `toolkit.ts`, `projects.ts`, `experience.ts`, `research.ts`. **Do not recreate old v8 files or undo v8.1.1/Experience improvements**.
4. Preserve the typed EN/VI data model and reuse role records between Home and detail pages. If strings already match the final meaning accurately, leave them as-is except required canonical branding, education, research and new CV path.
5. Update only existing rendering logic needed for four unique research entries or accurate dates, if necessary. Avoid CSS changes; if content truly overflows, shorten wording without losing verified facts, then report any deviation from prescribed copy rather than silently altering layout.
6. Validate CV and link migration; update focused regression checks using the current test architecture; run production build and browser smoke checks. Do not commit, push or deploy.

## 5. Acceptance gates and evidence

**Data/content gate (must pass):**

- Global branding reads `Data Engineer`; supporting Analytics Engineering, DA/BI still remain in context. Project role `Data & Analytics Engineer` is unchanged.
- Bosch: exact employer, period and equivalent approved internship title; both data sources, Dataflow Gen2, Lakehouse/Medallion, Fabric Notebooks + PySpark ETL on source tables underlying semantic model, SQL validation and query optimization, Power Automate submission tracking, defect analysis and monthly dashboard reporting. No semantic-model ownership invented.
- SGOD remains one company with both roles, distinct dates, internship status; Tiki and Backend case studies and diagrams stay intact. No exactly-once claim.
- Weather: 52 query locations, 1.8M reported mart, 32 dbt tests, hourly ingestion, 24h Telegram weather/model PM2.5 forecast, saved locations, alerts, freshness/dedup checks, all caveats.
- Education: GPA `3.75/4.00`, precise `03/2027 expected`, start `09/2023`.
- Research: 4 records, two different STAIS entries and correct evidence/years; unique React keys.
- Tools: all CV-listed technical skills plus prior NestJS/gRPC/Elasticsearch. No unsupported proficiency score.
- CV: **correct new bytes at `/CV_Tran_Gia_Kiet.pdf`**, old active references gone; its actual built artifact opens/downloads.

**Functional/UI gate (must pass):**

- `npm run check:all`; `git diff --check`; existing and targeted native tests. Add regressions for primary brand, GPA/grad date, Bosch technical facts, Weather caveats, four research items, SGOD grouping, exact CV URL.
- Browser verification on **Home, Weather, Tiki, Bosch, SGOD Data Engineer, Backend, Notes**. Verify EN and VI, dark and light, 320/390/768/1440px representative viewports, hash navigation, back/forward, focus, CV button, contrast, no horizontal overflow, Intro first-session logic, Data Foundry, Weather stage interaction, reduced motion.
- Compare before/after screenshots **only for representative affected states**; save temporary QA outputs under `/tmp`, not the repository. Social preview image must be visually compared only if changed.
- Make no unverifiable statement that Safari/Firefox, physical devices, Lighthouse, real user metrics or screen readers were tested unless they were actually tested.

**Report format:** `Files changed` + `old → new factual fields` + `unchanged portfolio-only content` + `commands/tests actually run` + `browser checks and limitations` + `CV asset status` + `open blockers`. Report anything that cannot be verified. No committing, pushing, merging or deploying.

## 6. Explicit STOP / ping-the-owner conditions

Stop the **affected change**, preserve the correct existing state and request owner's attention in the completion report if:

- `public/CV_Tran_Gia_Kiet.pdf` does not exist or its extracted content does not match the new CV.
- Current portfolio contains a fourth research/honor item different from the four listed here, or any publication proof/title/date contradicts these records. Do **not** overwrite/delete a valid item on assumption.
- Current production content or source contradicts a CV fact in a way this plan cannot adjudicate, especially status, project metrics, employer role dates or evidence links.
- Current component structure cannot accommodate prescribed copy without a UI/animation/layout change: do not secretly redesign; report the precise limitation.
- The source has an undisclosed distinct CV download route or another user-facing resume variant. Identify all references first, then align them consistently.

**Do not raise unnecessary blockers** for the CV omitting the Backend internship, STAIS 2025, Tiki or Engineering Notes: these are intentional, and they must stay on the portfolio.
