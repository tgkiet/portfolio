const initialPause = 180;
const linePause = 270;
const greetingHold = 530;
const cadenceMultiplier = 1.18;

/** One pending timer, cancelled when the welcome ends or is interrupted. */
export function typeGreeting(
  lines: readonly string[],
  onType: (line: number, text: string) => void,
  onReveal: () => void,
) {
  const segmenter = new Intl.Segmenter();
  const letters = lines.map(line => Array.from(segmenter.segment(line), part => part.segment));
  const total = letters.reduce((count, line) => count + line.length, 0);
  const interval = Math.round(Math.min(45, Math.round(2200 / total)) * cadenceMultiplier);
  let line = 0;
  let letter = 0;
  let timer = setTimeout(type, initialPause);

  function type() {
    const current = letters[line];
    letter++;
    onType(line, current.slice(0, letter).join(''));
    if (letter < current.length) {
      timer = setTimeout(type, interval);
    } else if (line < letters.length - 1) {
      line++;
      letter = 0;
      timer = setTimeout(type, linePause);
    } else {
      timer = setTimeout(onReveal, greetingHold);
    }
  }

  return () => clearTimeout(timer);
}
