import { projects } from '../../content';
import { Eyebrow } from '../../components/ui/Primitives';
import { CaseContents, CaseDecisions, CaseHeader } from '../../components/ui/DetailUi';
import { TikiArt } from './Artwork';
import type { Copy, Language } from '../../content';

export function TikiCase({ lang, copy }: { lang: Language; copy: Copy;}) {
  const d = projects.tiki[lang]; return <><CaseHeader tag={copy.work.internship} title={d.title} intro={d.intro} /><CaseContents label={copy.detail.onPage} items={[['overview', copy.detail.overview], ['architecture', copy.detail.architecture], ['decisions', copy.detail.decisions], ['scope', copy.detail.scope]]} /><div className="case-visual"><TikiArt copy={copy} large /></div>
    <section className="case-grid" id="overview"><div className="case-side"><Eyebrow>{copy.detail.problem}</Eyebrow><h2>{copy.detail.tikiProblemTitle}</h2></div><div className="case-reading"><p>{d.problem}</p></div></section>
    <section className="case-section" id="architecture"><div className="case-head"><Eyebrow>{copy.detail.architecture}</Eyebrow><h2>{copy.detail.tikiArchitectureTitle}</h2></div><div className="tiki-stages">{d.steps.map(([title, body], i) => <div key={title}><span>0{i + 1}</span><h3>{title}</h3><p>{body}</p></div>)}</div></section>
    <CaseDecisions title={copy.detail.tikiDecisionsTitle} items={d.decisions} />
    <div className="case-limits" id="scope" tabIndex={-1} role="region" aria-label={copy.detail.scope}><Eyebrow>{copy.detail.scope}</Eyebrow><p>{d.limitations}</p></div>
  </>;
}
