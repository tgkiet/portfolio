import { Fragment, useCallback, useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import { Check, Layers3, Play } from 'lucide-react';
import type { Copy } from '../../content';

type Stage = 'EXTRACT' | 'LOAD' | 'TRANSFORM' | 'SERVE';
const cx = (...values: Array<string | false | undefined>): string => values.filter(Boolean).join(' ');
function StageArt({ stage }: { stage: Stage;}) {
  switch (stage) {
    case 'EXTRACT': return <div className="raw-squares" aria-hidden="true">{Array.from({ length: 9 }, (_, i) => <i key={i} />)}</div>;
    case 'LOAD': return <Layers3 size={40} strokeWidth={1.4} aria-hidden="true" />;
    case 'TRANSFORM': return <div className="model-cells" aria-hidden="true">{Array.from({ length: 9 }, (_, i) => <i key={i} />)}</div>;
    default: return <div className="report-bars" aria-hidden="true">{[22, 39, 29, 47].map((a, i) => <i key={i} style={{ height: a }} />)}</div>;
  }
}

export function Foundry({ copy }: { copy: Copy;}) {
  const reduce = useReducedMotion();
  const [mode, setMode] = useState<'ELT' | 'ETL'>('ELT'), [active, setActive] = useState(-1), [running, setRunning] = useState(false), [complete, setComplete] = useState(false);
  const [entry, setEntry] = useState(''); const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const stages: Stage[] = mode === 'ELT' ? ['EXTRACT', 'LOAD', 'TRANSFORM', 'SERVE'] : ['EXTRACT', 'TRANSFORM', 'LOAD', 'SERVE'];
  const clear = useCallback(() => { timers.current.forEach(clearTimeout); timers.current = []; }, []);
  useEffect(() => () => clear(), [clear]);
  function chooseMode(next: 'ELT' | 'ETL') { clear(); setMode(next); setActive(-1); setRunning(false); setComplete(false); setEntry('') ;}
  function run() {    
if (running) return; clear(); setRunning(true); setComplete(false); setActive(-1); setEntry(copy.foundry.prompt);
    const interval = reduce ? 120 : 540;
    stages.forEach((step, i) => timers.current.push(setTimeout(() => { setActive(i); setEntry(copy.foundry.events[step]); }, i * interval)));
    timers.current.push(setTimeout(() => { setRunning(false); setComplete(true); setActive(-1) ;}, stages.length * interval + 180));
  }
  return <div className="foundry" aria-label="Interactive example comparing ELT and ETL">
    <div className="foundry-head"><span>{copy.foundry.tag}</span><span className="foundry-mode-caption">ELT &amp; ETL</span></div>
    <div className="foundry-title">{copy.foundry.name}<br /><em>{copy.foundry.highlight}</em></div>
    <p className="foundry-hint">{copy.foundry.instruction}</p>
    <div className="foundry-mode" role="group" aria-label="Pipeline processing mode">
      {(['ELT', 'ETL'] as const).map(x => <button type="button" key={x} disabled={running} onClick={() => chooseMode(x)} aria-pressed={mode === x} className={mode === x ? 'selected' : ''}>{x}</button>)}
    </div>
    <div className="foundry-stages" role="img" aria-label={stages.join(' then ')}>
      {stages.map((step, i) => <Fragment key={step}>{i > 0 && <span className="stage-connector" aria-hidden="true" />}<div className={cx('foundry-stage', active === i && 'active', complete && i === 3 && 'completed')}><span className="index">0{i + 1}</span><div className="stage-symbol"><StageArt stage={step} /></div><strong>{step}</strong></div></Fragment>)}
    </div>
    <div className="foundry-track" aria-hidden="true"><span style={{ left: (active < 0 ? (complete ? 100 : 0) : active * 33.333) + '%' }} /></div>
    <div className="foundry-actions"><button className="foundry-run" type="button" onClick={run} disabled={running}><Play size={15} fill="currentColor" aria-hidden="true" />{copy.foundry.run}</button><span className="foundry-state" role="status">{running ? copy.foundry.running : complete ? copy.foundry.complete : copy.foundry.ready}{complete && <Check size={14} />}</span></div>
    <div className="foundry-log"><span>{copy.foundry.log}</span><p aria-live="polite">{entry || copy.foundry.prompt}</p></div>
    <p className="foundry-disclaimer">{copy.foundry.simulated}</p>
  </div>;
}
