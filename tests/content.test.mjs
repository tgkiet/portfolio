import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { ui } from '../src/content/ui.ts';
import { projects } from '../src/content/projects.ts';
import { jobs } from '../src/content/experience.ts';
import { notes } from '../src/content/notes.ts';
import { toolGroups } from '../src/content/toolkit.ts';
import { research } from '../src/content/research.ts';

test('Introduction keeps three personal greeting lines without the removed closing slogan', () => {
  assert.deepEqual(ui.en.intro.lines, ['Hi, how are you?', "I'm Tran Gia Kiet.", 'Nice to meet you.']);
  assert.deepEqual(ui.vi.intro.lines, ['Xin chào, bạn khỏe không?', 'Mình là Trần Gia Kiệt.', 'Rất vui được gặp bạn.']);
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
  assert.match(projects.weather.en.intro, /52 configured locations/);
  assert.match(projects.weather.en.quality.join(' '), /32 dbt tests/);
  assert.match(projects.tiki.en.decisions.join(' '), /manual offset commits/i);
});

test('Research and roles stay in scope', () => {
  assert.deepEqual(Object.keys(jobs), ['bosch', 'sgoddata', 'backend']);
  assert.deepEqual(research.map(r => r.venue), ['STAIS', 'AIKING', 'HUIT']);
  assert.equal(toolGroups.length, 4);
  assert.equal(jobs.bosch.company, 'Bosch');
});
