import test from 'node:test';
import assert from 'node:assert/strict';
import { getRoute, routeHref, getPreference, savePreference, homeEntryPolicy, focusHomepage } from '../src/app/navigation.ts';

test('Hash routing is compatible with project subpaths', () => {
  assert.equal(routeHref('/projects/weather'), '#/projects/weather');
  assert.equal(routeHref('/notes'), '#/notes');
  const old = globalThis.window;
  try {
    globalThis.window = { location: { hash: '#/experience/backend' } };
    assert.equal(getRoute(), '/experience/backend');
    globalThis.window.location.hash = '#/%E0%A4%A';
    assert.equal(getRoute(), '/');
    globalThis.window.location.hash = '';
    assert.equal(getRoute(), '/');
  } finally { globalThis.window = old; }
});

test('Storage helpers are safe when browser storage is unavailable', () => {
  assert.equal(getPreference('missing', 'fallback'), 'fallback');
  assert.doesNotThrow(() => savePreference('preference', 'test'));
});

test('Home entry prioritizes explicit sections, valid restoration, session entry, then Cover', () => {
  assert.equal(homeEntryPolicy(true, 350, true), 'section');
  assert.equal(homeEntryPolicy(true, undefined, false), 'section');
  assert.equal(homeEntryPolicy(false, 0, true), 'restore');
  assert.equal(homeEntryPolicy(false, 1750, false), 'restore');
  assert.equal(homeEntryPolicy(false, undefined, true), 'homepage');
  assert.equal(homeEntryPolicy(false, undefined, false), 'cover');
  for (const invalid of [-1, NaN, Infinity]) {
    assert.equal(homeEntryPolicy(false, invalid, true), 'homepage');
    assert.equal(homeEntryPolicy(false, invalid, false), 'cover');
  }
});

test('Explore/skip focuses the original Homepage heading and aligns its Header, respecting reduced motion', () => {
  const previous = globalThis.document;
  const heading = { setAttribute(name, value) { this[name] = value; }, focus(options) { this.focused = options; } };
  const header = { scrollIntoView(options) { this.scrolled = options; } };
  try {
    globalThis.document = { querySelector(selector) { return selector === 'main h1' ? heading : header; } };
    focusHomepage(false);
    assert.equal(heading.tabindex, '-1');
    assert.deepEqual(heading.focused, { preventScroll: true });
    assert.deepEqual(header.scrolled, { behavior: 'smooth', block: 'start' });
    focusHomepage(true);
    assert.deepEqual(header.scrolled, { behavior: 'instant', block: 'start' });
  } finally { globalThis.document = previous; }
});
