import test from 'node:test';
import assert from 'node:assert/strict';
import { getRoute, routeHref, getPreference, savePreference } from '../src/app/navigation.ts';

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
