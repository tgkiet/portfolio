import test from 'node:test';
import assert from 'node:assert/strict';
import { ui } from '../src/content/ui.ts';
import { projects } from '../src/content/projects.ts';
import { jobs } from '../src/content/experience.ts';
import { notes } from '../src/content/notes.ts';
import { toolGroups } from '../src/content/toolkit.ts';
import { research } from '../src/content/research.ts';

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
