import { useId } from 'react';
import { jobs } from '../../content';
import type { Copy, JobId, Language } from '../../content';

export function RoleIllustration({ id, lang, copy }: { id: JobId; lang: Language; copy: Copy }) {
  const titleId = useId();
  const diagram = jobs[id][lang].diagram;
  return <figure className={`experience-flow experience-flow-${id}`} aria-labelledby={titleId}>
    <figcaption><h2 id={titleId}>{diagram.title}</h2><span>{copy.artwork.roleCaption}</span></figcaption>
    <ol className="experience-flow-steps">{diagram.steps.map(([title, detail], i) => <li key={title}>
      <span className="flow-order" aria-hidden="true">0{i + 1}</span><h3>{title}</h3><p>{detail}</p>
      {i === 2 && diagram.layers.length > 0 && <div className="flow-layers">{diagram.layers.map(layer => <span key={layer}>{layer}</span>)}</div>}
      {i < diagram.steps.length - 1 && <span className="flow-arrow" aria-hidden="true">→</span>}
    </li>)}</ol>
    <div className="experience-flow-delivery">
      <p className="flow-support">{diagram.support}</p>
      <dl className="flow-outputs">{diagram.outputs.map(([title, detail]) => <div key={title}><dt>{title}</dt><dd>{detail}</dd></div>)}</dl>
    </div>
  </figure>;
}
