import { useEffect, useId, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Check, Layers3, Play, RotateCcw } from 'lucide-react';
import type { Copy } from '../../content';
import { sampleOrders } from '../../content/foundry';
import { pipelineStages, prepareOrders, summarizeOrders } from './foundryModel';
import type { PipelineMode, Stage } from './foundryModel';

const prepared = prepareOrders(sampleOrders);
const summary = summarizeOrders(prepared.orders);
const summaryPeak = Math.max(1, ...summary.map(row => row.amount));

function StageArt({ stage }: { stage: Stage }) {
  if (stage === 'LOAD') return <Layers3 size={42} strokeWidth={1.3} />;
  if (stage === 'SERVE') return <div className="pipeline-bars">{summary.map(row => <i key={row.city} style={{ height: `${row.amount / summaryPeak * 44}px` }} />)}</div>;
  return <div className={stage === 'EXTRACT' ? 'pipeline-source' : 'pipeline-model'}>{Array.from({ length: stage === 'EXTRACT' ? sampleOrders.length : prepared.orders.length }, (_, i) => <i key={i} />)}</div>;
}

export function Foundry({ copy }: { copy: Copy }) {
  const c = copy.foundry;
  const reduce = useReducedMotion();
  const panelId = useId();
  const [mode, setMode] = useState<PipelineMode>('ELT');
  const [position, setPosition] = useState(-1);
  const [selected, setSelected] = useState<Stage>('EXTRACT');
  const [expanded, setExpanded] = useState(false);
  const [running, setRunning] = useState(false);
  const [complete, setComplete] = useState(false);
  const stages = pipelineStages(mode);

  useEffect(() => {
    if (!running) return;
    const timer = window.setTimeout(() => {
      if (position === 3) {
        setRunning(false);
        setComplete(true);
      } else {
        setPosition(position + 1);
        setSelected(pipelineStages(mode)[position + 1]);
      }
    }, reduce ? 80 : 950);
    return () => window.clearTimeout(timer);
  }, [running, position, mode, reduce]);

  function reset(next = mode) {
    setRunning(false);
    setComplete(false);
    setExpanded(false);
    setPosition(-1);
    setSelected('EXTRACT');
    setMode(next);
  }

  const isRaw = (stage: Stage) => stage === 'EXTRACT' || (stage === 'LOAD' && mode === 'ELT');
  const raw = isRaw(selected);
  const served = selected === 'SERVE';
  const count = (stage: Stage) => stage === 'SERVE' ? summary.length : isRaw(stage) ? sampleOrders.length : prepared.orders.length;
  const number = new Intl.NumberFormat(c.locale);
  const rows = served
    ? summary.map(row => [row.city, String(row.orders), number.format(row.amount)])
    : raw
      ? sampleOrders.map(row => [row.id, row.city, row.amount])
      : prepared.orders.map(row => [row.id, row.city, number.format(row.amount)]);
  const headers = served ? [c.city, c.count, c.amount] : [c.order, c.city, c.amount];
  const event = (stage: Stage) => stage === 'LOAD' ? c.events[mode === 'ELT' ? 'LOAD_ELT' : 'LOAD_ETL'] : c.events[stage];

  return <section className="foundry" aria-label={c.label}>
    <div className="foundry-head"><span>{c.tag}</span><span>{c.simulated}</span></div>
    <div className="foundry-heading"><h2 className="foundry-title">{c.name}<br /><em>{c.highlight}</em></h2>
      <div className="foundry-mode" role="group" aria-label={c.modeLabel}>
        {(['ELT', 'ETL'] as const).map(value => <button type="button" key={value} onClick={() => reset(value)} aria-pressed={mode === value}>{value}</button>)}
      </div>
    </div>
    <p className="foundry-comparison">{c.comparison[mode]}</p>
    <ol className="foundry-stages" aria-label={c.stagesLabel}>
      {stages.map((stage, i) => <motion.li key={stage} layout={reduce ? false : 'position'} transition={{ duration: .24, ease: [.2, .75, .25, 1] }}>
        <button type="button" onClick={() => { setSelected(stage); setExpanded(true); }} aria-label={`${stage} · ${count(stage)} ${c.rows}`} aria-pressed={expanded && selected === stage} aria-expanded={expanded && selected === stage} aria-controls={panelId} className={`foundry-stage${running && position === i ? ' active' : ''}`} data-complete={complete || position > i}>
          <span className="stage-index" aria-hidden="true">{complete || position > i ? <Check size={13} /> : `0${i + 1}`}</span>
          <span className="stage-figure" aria-hidden="true"><StageArt stage={stage} /></span>
          <strong>{stage}</strong><span className="stage-count">{count(stage)} {c.rows}</span>
        </button>
      </motion.li>)}
    </ol>
    <progress className="foundry-progress" max={4} value={complete ? 4 : Math.max(0, position)} aria-label={c.progress} />
    <div className="foundry-actions"><button className="foundry-run" type="button" disabled={running} onClick={() => { setPosition(0); setSelected(stages[0]); setComplete(false); setRunning(true); }}><Play size={14} aria-hidden="true" />{complete ? c.rerun : c.run}</button>
      <button className="foundry-reset" type="button" onClick={() => reset()}><RotateCcw size={14} aria-hidden="true" />{c.reset}</button>
    </div>
    <p className="foundry-state" role="status" aria-atomic="true">{running ? `${c.running} · ${stages[position]}` : complete ? `${c.complete}. ${c.result}` : c.ready}</p>
    <details className="foundry-inspector" open={expanded} onToggle={e => setExpanded(e.currentTarget.open)}>
      <summary>{complete ? c.viewResult : c.inspect}</summary>
      <div className="inspector-content" id={panelId}>
        <div className="inspector-heading"><strong>{selected} · {served ? c.summary : raw ? c.raw : c.clean}</strong><span>{rows.length} {c.rows}</span></div>
        <p className="foundry-explanation">{event(selected)}</p>
        <table><caption className="sr-only">{c.sample}: {selected}</caption><thead><tr>{headers.map(header => <th scope="col" key={header}>{header}</th>)}</tr></thead>
          <tbody>{rows.map((row, i) => <tr key={i} className={raw && (i === 2 || i === 4) ? 'sample-flagged' : ''}>{row.map((value, j) => <td key={j}>{value}</td>)}</tr>)}</tbody>
        </table>
        <p className="foundry-quality">{raw ? c.rawNote : served ? c.result : c.quality}</p>
      </div>
    </details>
  </section>;
}
