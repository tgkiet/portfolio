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
function mix(foreground, background, opacity) {
  const channels = hex => hex.slice(1).match(/../g).map(value => parseInt(value, 16));
  const behind = channels(background);
  return '#' + channels(foreground).map((value, i) =>
    Math.round(value * opacity + behind[i] * (1 - opacity)).toString(16).padStart(2, '0')).join('');
}

const themes = [...css.matchAll(/:root\[data-theme='(dark|light)'\]\s*\{([^}]+)\}/g)];
assert.equal(themes.length, 2, 'Both theme palettes must be available for contrast checks');
test('The initial browser theme color matches the dark canvas', () => {
  const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
  const dark = themes.find(([, theme]) => theme === 'dark')[2];
  assert.equal(html.match(/name="theme-color" content="(#[\da-f]{6})"/)?.[1], dark.match(/--bg:\s*(#[\da-f]{6});/)?.[1]);
});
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
  test(`${theme}: both chart traces meet 3:1 against the chart paper`, () => {
    for (const trace of ['weather-chart', 'weather-secondary']) {
      const ratio = contrast(colors[trace], colors['weather-paper']);
      assert.ok(ratio >= 3, `${theme}: ${trace} is ${ratio.toFixed(2)}:1`);
    }
  });
  if (theme === 'dark') {
    test('dark: text and control contrast holds on the new surfaces and Hero gradient peak', () => {
      const surfaces = {
        ...colors,
        'hero-peak': mix(colors['hero-ambient'], colors.bg, .45),
        'weather-selection': mix(colors.accent, colors.panel, .08),
      };
      for (const [text, minimum, backgrounds] of [
        ['ink', 4.5, ['recessed', 'hero-peak', 'weather-selection']],
        ['muted', 4.5, ['recessed', 'hero-peak', 'weather-selection']],
        ['secondary', 4.5, ['bg', 'panel', 'surface', 'hero-peak']],
        ['seafoam', 4.5, ['bg', 'panel', 'surface', 'hero-peak']],
        ['accent', 4.5, ['recessed', 'hero-peak', 'weather-selection']],
        ['control-line', 3, ['bg', 'recessed', 'panel', 'surface', 'hero-peak']],
        ['lime', 3, ['bg', 'recessed', 'panel', 'surface']],
      ]) {
        for (const bg of backgrounds) {
          const ratio = contrast(colors[text], surfaces[bg]);
          assert.ok(ratio >= minimum, `dark: ${text} on ${bg} is ${ratio.toFixed(2)}:1 (min ${minimum})`);
        }
      }
    });
  }
}
