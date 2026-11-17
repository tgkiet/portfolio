# Grounding and source boundaries

This portfolio was derived from the user's supplied materials:

* `dataAnalyticsEngineer_TranGiaKiet.pdf` and matching LaTeX source: Bosch, SGOD Data Engineer, Weather project, university, two publications and HUIT award.
* Two supplied `README.md` files for Vietnam Weather & Air Quality: sources, architecture, 52 locations, API backfills, dbt testing, dashboards and Telegram.
* `tgk_diary.md`: Tiki Kafka/Selenium debugging, consumer rebalance, manual offsets and retry safety. Only high-level engineering decisions are publicly summarized.
* Three LinkedIn screenshots provided by the user: **SGOD Back End Developer, March to August 2025**, voice search microservice using NestJS, gRPC, Elasticsearch, Speech-to-Text and Clean/Hexagonal Architecture.
* Approved **Design Review 09** preview for the visual direction.
* Owner-verified Experience redesign brief supplied in this conversation: exact company names, internship types and dates, approved EN/VI Home summaries, technical responsibilities, and explicit confirmation of PySpark and Microsoft Fabric Notebooks at Bosch. This brief is sufficient evidence; no additional LinkedIn screenshots are required.

These source documents are **not** copied into the ZIP except the CV PDF intended for public download. Do not add internal work files or project logs to a public Git repository without explicit authorization.

## Facts that must remain precise

**Weather:** 52 configured query locations (30 Hanoi, 22 Ho Chi Minh City). Open-Meteo APIs; model-based PM2.5 derived from CAMS Global at a coarse grid. PostgreSQL stores raw/processed data, dbt manages Silver/Gold and 32 tests; Airflow orchestrates. Superset and Telegram offer analysis and access. The CV reports an analytics mart with about 1.8 million rows. This is not a current live counter; avoid promising 100% uptime or observational monitoring coverage.

**Tiki:** SGOD internship September 2025 to March 2026. Selenium finds category URLs and extracts data; Kafka carries messages, MongoDB stores product metadata, MinIO stores images. Long-running Selenium work can cause Kafka rebalances; manual commits, URL deduplication and upserts aid retry recovery. Do not claim guaranteed exactly-once processing.

**Bosch:** Data Analyst (Audit - Metric), Internship, August 2026 to Present, Ho Chi Minh City. Brand: Bosch; company: Bosch Global Software Technologies Vietnam. Dataflow Gen2, SharePoint quality metrics, Fabric Lakehouse, Bronze/Silver/Gold, SQL validation, defect analysis, dashboards and monthly reporting. PySpark and Microsoft Fabric Notebooks in the data preparation workflow are explicitly owner-confirmed; do not infer unverified implementation details or outcomes. No internal dataset or dashboard screenshots should be published.

**SGOD:** SGOD Solution And Technology Company Limited, Ho Chi Minh City, March 2025 to March 2026. Data Engineer (September 2025 to March 2026) and Back End Developer (March to August 2025) are two internship roles under this one company. The owner confirms modular separation of configuration, crawling, API clients and persistence for the data role. Manual commits and retry-safe persistence mitigate replay; they do not guarantee exactly-once processing.

**Backend:** The owner confirms NestJS, Speech-to-Text, Elasticsearch, HTTP/gRPC and Clean/Hexagonal Architecture boundaries. Do not invent latency reductions, traffic, SLA, team size or production KPIs. Do not assign an unverified protocol to a specific integration; describe HTTP/gRPC at the service-communication level.

**Education:** Bachelor of Data Science, University of Transport Ho Chi Minh City, GPA 3.73/4.00, expected 2027.

**Research:** STAIS 2025 and AIKING 2025 original paper titles and HUIT 2024 Third Prize are included with URLs from the CV. Keep publication and award claims accurate.
