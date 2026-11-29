import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { profile } from '../src/content/profile.ts';
import { ui } from '../src/content/ui.ts';
import { jobs, employers } from '../src/content/experience.ts';
import { projects } from '../src/content/projects.ts';
import { research } from '../src/content/research.ts';
import { toolGroups } from '../src/content/toolkit.ts';

test('Primary DE brand, exact education dates and authoritative CV replace obsolete facts', () => {
  assert.equal(profile.name, 'Tran Gia Kiet');
  assert.equal(profile.displayName, 'Trần Gia Kiệt');
  assert.equal(ui.en.hero.role, 'Data Engineer');
  assert.equal(ui.vi.hero.role, 'Data Engineer');
  assert.equal(profile.education.gpa, '3.75/4.00');
  assert.equal(profile.education.start, '2023-09');
  assert.equal(profile.education.graduation, '2027-03');
  assert.equal(profile.education.range.en, 'September 2023 – March 2027 (Expected)');
  assert.equal(profile.education.range.vi, '09/2023 – 03/2027 (dự kiến)');
  assert.equal(profile.cv, '/CV_Tran_Gia_Kiet.pdf');
  const pdf = readFileSync(new URL('../public' + profile.cv, import.meta.url));
  assert.equal(pdf.subarray(0, 5).toString(), '%PDF-');
  assert.match(pdf.subarray(-1024).toString(), /%%EOF/);
  const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
  assert.match(html, /<title>Tran Gia Kiet \| Data Engineer<\/title>/);
  assert.match(html, /property="og:title" content="Tran Gia Kiet \| Data Engineer"/);
  assert.match(html, /name="twitter:title" content="Tran Gia Kiet \| Data Engineer"/);
  assert.equal(projects.weather.role, 'Data & Analytics Engineer');
});

test('Coastal Hero uses the approved slogans and navigation labels in both languages', () => {
  const { en, vi } = ui;
  assert.equal(en.hero.slogan, "Good data doesn't happen by accident.");
  assert.equal(vi.hero.slogan, 'Dữ liệu tốt không tự nhiên mà có.');
  assert.deepEqual(en.hero.actions, ['Explore Portfolio', 'View CV']);
  assert.deepEqual(vi.hero.actions, ['Khám phá Portfolio', 'Xem CV']);
  assert.deepEqual(en.hero.cards, ['Professional Experience', 'Selected Projects']);
  assert.deepEqual(vi.hero.cards, ['Kinh nghiệm làm việc', 'Dự án tiêu biểu']);
});

test('Bosch records list both sources, source-table PySpark ETL and submission tracking without changing role structure', () => {
  assert.equal(jobs.bosch.en.points.length, 3);
  assert.equal(jobs.bosch.vi.points.length, 3);
  assert.equal(jobs.bosch.en.role, 'Data Analyst (Audit - Metric)');
  assert.equal(jobs.bosch.employmentType.en, 'Internship');
  const en = jobs.bosch.en.points.flat().join(' ');
  for (const term of ['SharePoint', 'Azure SQL Database', 'Dataflow Gen2', 'Bronze', 'Silver', 'Gold', 'PySpark', 'Fabric Notebooks', 'tables underlying a semantic model', 'query optimization', 'Power Automate', 'submission tracking', 'defect analysis']) assert(en.includes(term), term);
  assert.doesNotMatch(en, /built (?:a |the )?semantic model/i);
  for (const tool of ['Azure SQL Database', 'Power Automate', 'PySpark', 'Microsoft Fabric Notebooks']) assert(jobs.bosch.stack.includes(tool));
  assert.deepEqual(employers[1].roles, ['sgoddata', 'backend']);
  assert.equal(employers[1].period.en, 'March 2025 to March 2026');
  assert.equal(jobs.sgoddata.en.points.length, 4);
  assert.equal(jobs.backend.en.points.length, 4);
});

test('Weather keeps three stat slots and provenance while adding the historical mart and Telegram capabilities', () => {
  assert.equal(projects.weather.en.title, 'Vietnam Weather & Air Quality Analytics Platform');
  assert.deepEqual(projects.weather.en.stats, [['52', 'Query locations'], ['32', 'dbt tests'], ['Hourly', 'Scheduled ingestion']]);
  assert.deepEqual(projects.weather.vi.stats.map(row => row[0]), ['52', '32', 'Theo giờ']);
  assert.match(projects.weather.en.stages[3][1], /1\.8 million.*historical snapshot, not a live counter/);
  const serving = projects.weather.en.serving.join(' ');
  for (const term of ['24-hour', 'modeled PM2.5', 'saved locations', 'daily alerts', 'freshness', 'deduplication', 'on demand', 'periodic briefings']) assert(serving.includes(term), term);
  const detail = JSON.stringify(projects.weather.en);
  for (const term of ['JSONB', 'incremental', 'time keys', 'backfill', 'CAMS Global', 'not 52 independent monitoring stations', 'grid cell']) assert(detail.includes(term), term);
  assert.equal(projects.weather.period, 'March 2026 to June 2026');
});

test('Four distinct research records preserve both STAIS papers and the CV evidence links', () => {
  assert.deepEqual(research.map(r => r.id), ['stais-2026', 'stais-2025', 'aiking-2025', 'huit-2024']);
  assert.equal(new Set(research.map(r => r.id)).size, 4);
  assert.deepEqual(research.map(r => r.date), ['October 2026', 'September 2025', 'July 2025', 'August 2024']);
  assert.equal(research[0].title, 'EG-cDAGAN: Epsilon-Greedy Difficulty-Aware Curriculum Learning for Conditional Image Generation');
  assert.match(research[0].subtitle, /Proceedings p\. 57/);
  assert.equal(research[0].url, 'https://drive.google.com/file/d/1UK7NdSjTFGZviwvW9CSVm-Tg2hyG3L2G/view');
  assert.equal(research[1].url, 'https://drive.google.com/file/d/1T0l5VWB7Ygeo8yexUb9gzhjbMeCTL92i/view');
  assert.match(research[1].title, /SPD-GAN/);
  assert.equal(research[3].url, 'https://drive.google.com/file/d/12CBoaIlmaeWJiF1ZY4lmaEVhLI_7jrzn/view');
  assert.deepEqual(research[3].award, { en: 'Third Prize', vi: 'Giải Ba' });
  assert.equal('award' in research[0], false);
});

test('Four skills groups retain backend tools while including the approved CV tool coverage', () => {
  assert.equal(toolGroups.length, 4);
  const tools = toolGroups.flatMap(group => group.tools);
  for (const term of ['Python', 'SQL', 'PySpark', 'pandas', 'psycopg2', 'Apache Kafka', 'Apache Airflow', 'dbt', 'Microsoft Fabric', 'Azure SQL Database', 'PostgreSQL', 'MongoDB', 'MinIO', 'Power BI', 'Apache Superset', 'Power Automate', 'Docker', 'Git', 'Linux', 'Selenium', 'NestJS', 'gRPC', 'Elasticsearch']) assert(tools.includes(term), term);
});
