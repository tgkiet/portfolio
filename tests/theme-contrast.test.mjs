import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const css = readFileSync(new URL('../src/styles/tokens.css', import.meta.url), 'utf8');
function luminance(hex) {
  const channels = hex.slice(1).match(/../g).map(value => parseInt(value, 16) / 255)
    .map(value => value <= .04045 ? value / 12.92 : ((value + .055) / 1.055) ** 2.4);
  return channels[0] * .2126 + channels[1] * .7152 + channels[2] * .0722;
}
function contrast(a, b) {
  const values = [luminance(a), luminance(b)].sort((x, y) => x - y);
  return (values[1] + .05) / (values[0] + .05);
}

const themes = [...css.matchAll(/:root\[data-theme='(dark|light)'\]\s*\{([^}]+)\}/g)];
assert.equal(themes.length, 2, 'Both theme palettes must be available for contrast checks');
for (const [, theme, body] of themes) {
  const colors = Object.fromEntries([...body.matchAll(/--([\w-]+):\s*(#[\da-f]{6});/gi)].map(([, key, value]) => [key, value]));
  test(`${theme}: semantic text colors meet 4.5:1 on their surfaces`, () => {
    const pairs = ['ink', 'muted', 'accent', 'lime'].flatMap(text => ['bg', 'panel', 'surface'].map(bg => [text, bg]));
    pairs.push(['accent-ink', 'accent'], ['bg', 'lime'], ['weather-ink', 'weather-bg'], ['weather-ink', 'weather-paper'], ['weather-message-ink', 'weather-message'], ['tiki-ink', 'tiki-bg'], ['tiki-ink', 'tiki-paper'], ['tiki-console-ink', 'tiki-console']);
    for (const [text, bg] of pairs) {
      const ratio = contrast(colors[text], colors[bg]);
      assert.ok(ratio >= 4.5, `${theme}: ${text} on ${bg} is ${ratio.toFixed(2)}:1`);
    }
  });
}
