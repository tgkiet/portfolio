import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { typeGreeting } from '../src/components/layout/opening.ts';
import { ui } from '../src/content/ui.ts';

test('Both approved crops have lightweight WebP exports for the welcome layer', () => {
  for (const orientation of ['desktop', 'mobile']) {
    const file = new URL(`../public/assets/coastal/background/hero-soft-${orientation}.webp`, import.meta.url);
    const image = readFileSync(file);
    assert.equal(image.toString('ascii', 0, 4), 'RIFF');
    assert.equal(image.toString('ascii', 8, 12), 'WEBP');
    assert.ok(image.length < 4 * 1024, `${orientation} welcome image must stay under 4 KiB`);
  }
});

test('The opening types complete graphemes in order and reveals after the hold', t => {
  t.mock.timers.enable({ apis: ['setTimeout'] });
  const frames = [];
  let revealed = false;
  const stop = typeGreeting(['a\u0301b', '🌊'], (line, text) => frames.push([line, text]), () => { revealed = true; });
  t.mock.timers.tick(179);
  assert.deepEqual(frames, []);
  t.mock.timers.tick(1);
  assert.deepEqual(frames, [[0, 'a\u0301']]);
  t.mock.timers.tick(52);
  assert.deepEqual(frames, [[0, 'a\u0301']]);
  t.mock.timers.tick(1);
  t.mock.timers.tick(269);
  assert.deepEqual(frames, [[0, 'a\u0301'], [0, 'a\u0301b']]);
  t.mock.timers.tick(1);
  assert.deepEqual(frames, [[0, 'a\u0301'], [0, 'a\u0301b'], [1, '🌊']]);
  t.mock.timers.tick(529);
  assert.equal(revealed, false);
  t.mock.timers.tick(1);
  assert.equal(revealed, true);
  stop();
});

test('Interrupting the greeting or the completed hold cancels further work', t => {
  t.mock.timers.enable({ apis: ['setTimeout'] });
  for (const cancelAfterFirstLetter of [true, false]) {
    const frames = [];
    const stop = typeGreeting(['Hi'], (line, text) => frames.push(text), () => assert.fail('Cancelled greeting revealed'));
    t.mock.timers.tick(180);
    if (!cancelAfterFirstLetter) t.mock.timers.tick(53);
    stop();
    t.mock.timers.tick(5000);
    assert.deepEqual(frames, cancelAfterFirstLetter ? ['H'] : ['H', 'Hi']);
  }
});

for (const [language, locale, interval] of [
  ['English', 'en', 50],
  ['Vietnamese', 'vi', 33],
]) {
  test(`${language}: the current greeting uses the expected per-grapheme cadence`, t => {
    t.mock.timers.enable({ apis: ['setTimeout'] });
    const frames = [];
    const stop = typeGreeting(ui[locale].intro.lines, (line, text) => frames.push(text), () => {});
    t.mock.timers.tick(180);
    assert.equal(frames.length, 1);
    t.mock.timers.tick(interval - 1);
    assert.equal(frames.length, 1);
    t.mock.timers.tick(1);
    assert.equal(frames.length, 2);
    stop();
  });
}
