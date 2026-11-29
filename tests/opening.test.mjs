import test from 'node:test';
import assert from 'node:assert/strict';
import { typeGreeting } from '../src/components/layout/opening.ts';

test('The opening types complete graphemes in order and reveals after the hold', t => {
  t.mock.timers.enable({ apis: ['setTimeout'] });
  const frames = [];
  let revealed = false;
  const stop = typeGreeting(['a\u0301b', '🌊'], (line, text) => frames.push([line, text]), () => { revealed = true; });
  t.mock.timers.tick(179);
  assert.deepEqual(frames, []);
  t.mock.timers.tick(1);
  assert.deepEqual(frames, [[0, 'a\u0301']]);
  t.mock.timers.tick(45);
  t.mock.timers.tick(210);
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
    if (!cancelAfterFirstLetter) t.mock.timers.tick(45);
    stop();
    t.mock.timers.tick(5000);
    assert.deepEqual(frames, cancelAfterFirstLetter ? ['H'] : ['H', 'Hi']);
  }
});
