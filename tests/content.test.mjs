import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { ui } from '../src/content/ui.ts';
import { projects } from '../src/content/projects.ts';
import { jobs, employers } from '../src/content/experience.ts';
import { notes } from '../src/content/notes.ts';
import { toolGroups } from '../src/content/toolkit.ts';
import { research } from '../src/content/research.ts';

test('Coastal Cover has the approved Unicode identity and localized exploration control', () => {
  for (const lang of ['en', 'vi']) {
    assert.equal(ui[lang].intro.name, 'Trần Gia Kiệt');
    assert.equal(ui[lang].intro.role, 'Data Engineer');
    assert.equal('skip' in ui[lang].intro, false);
  }
  assert.equal(ui.en.intro.explore, 'Scroll to explore');
  assert.equal(ui.vi.intro.explore, 'Cuộn để khám phá');
});

test('The opening uses the approved three-line greeting in both languages', () => {
  assert.deepEqual(ui.en.intro.lines, ['Hi, how’s it going?', 'I’m Tran Gia Kiet', 'Glad you’re here.']);
  assert.deepEqual(ui.vi.intro.lines, ['Lâu rồi không gặp, bạn khỏe hong?', 'Mình là Trần Gia Kiệt', 'Rất vui được gặp lại bạn.']);
});

test('The missing-page explanation is distinct from its Home action in EN and VI', () => {
  assert.equal(ui.en.notFound, 'This page could not be found.');
  assert.equal(ui.vi.notFound, 'Không tìm thấy trang này.');
  for (const lang of ['en', 'vi']) assert.notEqual(ui[lang].notFound, ui[lang].nav.home);
});

test('Homepage social metadata points to the supplied 1200 by 630 PNG', () => {
  const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
  const png = readFileSync(new URL('../public/social-preview.png', import.meta.url));
  assert.equal(png.subarray(0, 8).toString('hex'), '89504e470d0a1a0a');
  assert.equal(png.readUInt32BE(16), 1200);
  assert.equal(png.readUInt32BE(20), 630);
  for (const tag of ['og:image', 'twitter:image']) {
    assert.match(html, new RegExp(`(?:property|name)="${tag}" content="https://trangiakiet.pages.dev/social-preview.png"`));
  }
  assert.match(html, /name="twitter:card" content="summary_large_image"/);
  const ogAlt = html.match(/property="og:image:alt" content="([^"]+)"/)?.[1];
  const twitterAlt = html.match(/name="twitter:image:alt" content="([^"]+)"/)?.[1];
  assert.match(ogAlt ?? '', /sunrise artwork inspired by Ly Son/);
  assert.equal(ogAlt, twitterAlt);
});

function shapeOf(value) {
  if (Array.isArray(value)) return value.map(shapeOf);
  if (value && typeof value === 'object') return Object.fromEntries(Object.entries(value).map(([key, val]) => [key, shapeOf(val)]));
  return typeof value;
}

test('UI translation keys retain the same shape', () => {
  assert.deepEqual(shapeOf(ui.en), shapeOf(ui.vi));
});

test('Every project has matching EN and VI content structure', () => {
  for (const project of Object.values(projects)) assert.deepEqual(shapeOf(project.en), shapeOf(project.vi));
});

test('Every role and note has matching EN and VI content structure', () => {
  for (const job of Object.values(jobs)) assert.deepEqual(shapeOf(job.en), shapeOf(job.vi));
  for (const note of Object.values(notes)) assert.deepEqual(shapeOf(note.en), shapeOf(note.vi));
});

test('Project facts and caveats remain grounded', () => {
  assert.match(projects.weather.en.limitations, /not 52 independent monitoring stations/);
  assert.match(projects.weather.en.intro, /52 query locations/);
  assert.match(projects.weather.en.quality.join(' '), /32 dbt tests/);
  assert.match(projects.tiki.en.decisions.join(' '), /manual offset commits/i);
});

test('Research and roles stay in scope', () => {
  assert.deepEqual(Object.keys(jobs), ['bosch', 'sgoddata', 'backend']);
  assert.deepEqual(research.map(r => r.venue), ['STAIS', 'STAIS', 'AIKING', 'HUIT']);
  assert.equal(toolGroups.length, 4);
  assert.equal(jobs.bosch.company, 'Bosch');
});

test('Experience groups the exact internship roles and dates under two employers', () => {
  assert.deepEqual(employers.map(company => company.roles), [['bosch'], ['sgoddata', 'backend']]);
  assert.equal(employers[0].fullName, 'Bosch Global Software Technologies Vietnam');
  assert.equal(employers[1].fullName, 'SGOD Solution And Technology Company Limited');
  assert.equal(employers[1].period.en, 'March 2025 to March 2026');
  assert.equal(jobs.bosch.en.role, 'Data Analyst (Audit - Metric)');
  assert.equal(jobs.sgoddata.en.role, 'Data Engineer');
  assert.equal(jobs.backend.en.role, 'Back End Developer');
  assert.deepEqual(Object.values(jobs).map(job => job.period.en), ['August 2026 to Present', 'September 2025 to March 2026', 'March 2025 to August 2025']);
  for (const job of Object.values(jobs)) {
    assert.equal(job.employmentType.en, 'Internship');
    assert.equal(job.employmentType.vi, 'Thực tập');
  }
});

test('Experience includes owner-confirmed tools, recovery limits and architecture boundaries', () => {
  for (const technology of ['PySpark', 'Microsoft Fabric Notebooks', 'SQL']) assert(jobs.bosch.stack.includes(technology));
  for (const lang of ['en', 'vi']) {
    assert.match(JSON.stringify(jobs.bosch[lang]), /PySpark/);
    assert.match(JSON.stringify(jobs.bosch[lang]), /Notebooks/);
    assert.equal(jobs.bosch[lang].points.length, 3);
    assert.equal(jobs.sgoddata[lang].points.length, 4);
    assert.equal(jobs.backend[lang].points.length, 4);
  }
  const data = jobs.sgoddata.en.points.flat().join(' ');
  assert.match(data, /rebalance/i);
  assert.match(data, /upsert/i);
  assert.match(data, /configuration.*crawling.*API clients.*persistence/);
  assert.match(jobs.sgoddata.en.note, /not.*exactly.once/i);
  assert.match(jobs.backend.en.points.flat().join(' '), /Clean.*Hexagonal/);
  assert.match(jobs.backend.en.points.flat().join(' '), /HTTP.*gRPC/);
});
