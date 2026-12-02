# Content sources and claim boundaries

This is the current factual reference for content maintenance. The website's typed records live in `src/content/`; they implement approved wording, not permission to invent new professional claims. Edit EN/VI together using the [editing guide](EDITING_GUIDE.md).

## Authority

1. The approved one-page [Data Engineer CV](../public/CV_Tran_Gia_Kiet.pdf) supplies the professional facts it lists. Keep the exact filename and root URL `/CV_Tran_Gia_Kiet.pdf`.
2. Owner-confirmed portfolio material supplies legitimate facts omitted from the selective CV: SGOD Backend, STAIS 2025, Tiki detail and Engineering Notes. Omission from the CV is not a reason to remove them.
3. Use current source for implementation behavior and the [runbook](RUNBOOK.md#production-configuration) for owner-confirmed hosting settings. Historical QA/packaging reports do not override these sources or claim new verification.

The [completed implementation plan](Archive/Codex_Portfolio_Data_Engineer_Content_Alignment_FINAL.md) and [QA record](Archive/DATA_ENGINEER_CONTENT_ALIGNMENT_QA.md) are historical evidence of the content alignment. They do not override the approved Data Engineer CV, current application source, current professional facts or the current editing instructions.

Earlier source material included the Data & Analytics Engineer CV/LaTeX, two Weather READMEs, a technical diary and owner-provided LinkedIn evidence. Those private materials are not bundled in the repository. Publish the approved CV only; do not add raw diaries, internal files or confidential datasets. Do not add its phone number as a new web field.

## Current verified facts

| Area / record | Facts and limits |
| --- | --- |
| Identity: `profile.ts`, `ui.ts` | Tran Gia Kiet / Trần Gia Kiệt, Ho Chi Minh City; primary Data Engineer brand with Analytics Engineering, Data Analytics, BI and Backend context. Weather's project-specific role remains Data & Analytics Engineer. |
| Bosch: `experience.ts` | Bosch Global Software Technologies Vietnam (BGSV); display brand Bosch. Data Analyst (Audit - Metric), Internship, August 2026–Present. Fabric ELT/Dataflow Gen2 from SharePoint and Azure SQL Database into Medallion Lakehouses. PySpark ETL in Fabric Notebooks extracts/transforms tables underlying a semantic model; it does not establish ownership of that model. SQL validation/query optimization, Fabric pipelines + Power Automate submission tracking, defect analysis and monthly dashboard reporting. No inferred Power BI dashboard authorship, measured gains or private infrastructure. |
| SGOD: `experience.ts` | SGOD Solution And Technology Company Limited, March 2025–March 2026 overall. Data Engineer: September 2025–March 2026. Back End Developer: March–August 2025. Both internships, one employer, separate roles. |
| Tiki/data role: `projects.ts`, `experience.ts` | Python/Selenium discovery and product collection → Kafka consumers → MongoDB metadata/MinIO images. Manual offset commits, URL deduplication and upserts support replay-aware persistence. Long-running browser work can trigger rebalance/replay. Storage and offset commits are separate; retries can repeat work. No exactly-once guarantee, throughput metric or complete elimination of duplicate processing. Configuration/crawling/API clients/persistence are separated. |
| Backend: `experience.ts` | NestJS voice-search microservice, Speech-to-Text, Elasticsearch, HTTP/gRPC and Clean/Hexagonal boundaries. Describe communication at service level; do not assign an unverified protocol to a particular integration. No invented scale, latency, availability or business metrics. |
| Weather: `projects.ts` | Vietnam Weather & Air Quality Analytics Platform, March–June 2026. Dockerized Airflow/PostgreSQL/dbt ELT, Open-Meteo, Bronze JSONB, Silver incremental models, Gold joins and time keys, 32 dbt tests, Superset. Telegram supports on-demand/periodic delivery, 24-hour weather/modeled PM2.5 forecasts, saved locations, daily alerts, freshness checks and notification deduplication. |
| Weather numerical claims | 52 query coordinates (30 Hanoi, 22 Ho Chi Minh City), not 52 observation stations. CAMS Global modeled PM2.5 forecasts, not measured air quality; nearby coordinates can share a grid cell. About 1.8M mart records is a reported historical snapshot, not a live counter. Keep hourly ingestion separate from freshness/coverage; historical availability depends on actual backfill/model refresh. No verified forecast accuracy, alert-delivery SLA or uptime guarantee. Alert rules are project-configured, not medical guidance. |
| Education: `profile.ts` | Bachelor of Data Science, University of Transport Ho Chi Minh City (UTH), September 2023–March 2027 (Expected), GPA 3.75/4.00. |

## Research and honors

`src/content/research.ts` is an ordered shared-title list, not two independently translated paper-title sets. Maintain exactly four distinct stable IDs and their full original English titles. Date and award labels are localized in EN/VI.

| ID | Date | Record / evidence |
| --- | --- | --- |
| `stais-2026` | October 2026 | EG-cDAGAN: Epsilon-Greedy Difficulty-Aware Curriculum Learning for Conditional Image Generation; international STAIS proceedings p. 57. No award claim. |
| `stais-2025` | September 2025 | A Study on Difficulty Adjustment Solutions for the Discriminator in Generative Models (SPD-GAN); national STAIS proceedings p. 114. Separate paper, retained legacy evidence. |
| `aiking-2025` | July 2025 | Applying Machine Learning to Optimize Online Credit Transaction Fraud Detection; AIKING proceedings p. 398. |
| `huit-2024` | August 2024 | Applying Blockchain in Food Traceability; Third Prize / Giải Ba, 8th Conference on Food Safety and Food Security. The current CV's direct certificate supersedes the older folder link. |

Use the exact evidence URLs in the approved records/CV. External Google Drive availability is not established merely by an embedded link; report actual access failures without inventing replacement evidence.

## Illustrations and localization

The Foundry fixture is synthetic teaching data, unrelated to project/employer records. Its five input rows yield three valid orders, two city totals and 365,000 VND. Weather chart trends and Tiki sample URLs are labeled illustrations. Experience figures are conceptual workflows; publish no internal dashboards. Preserve these distinctions in both languages.

`ui.ts` owns interface labels, Home summaries and Foundry feedback; `projects.ts`, `experience.ts` and `notes.ts` own localized long-form copy; `profile.ts`, `research.ts` and `toolkit.ts` share facts/names with localized ranges, award labels or context where needed. Keep four tool groups without proficiency meters. Tests validate selected facts and translation structure; they do not independently authenticate every professional claim.
