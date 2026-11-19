import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { profile, projects } from '../../content';
import { ExternalLink, Eyebrow } from '../../components/ui/Primitives';
import { CaseContents, CaseDecisions, CaseHeader } from '../../components/ui/DetailUi';
import { WeatherArt } from './Artwork';
import type { Copy, Language } from '../../content';

export function WeatherCase({ lang, copy }: { lang: Language; copy: Copy;}) {
  const d = projects.weather[lang]; const [stage, setStage] = useState(0);
  return <><CaseHeader copy={copy} tag={copy.work.personal + ' · ' + projects.weather.role} title={d.title} intro={d.intro} />
    <CaseContents label={copy.detail.onPage} items={[['overview', copy.detail.overview], ['architecture', copy.detail.architecture], ['quality', copy.detail.quality], ['decisions', copy.detail.decisions], ['scope', copy.detail.scope]]} />
    <div className="case-visual"><WeatherArt copy={copy} large /></div>
    <div className="case-stats">{d.stats.map(([number, label]) => <div key={label}><strong>{number}</strong><span>{label}</span></div>)}</div>
    <section className="case-grid" id="overview"><div className="case-side"><Eyebrow>{copy.detail.problem}</Eyebrow><h2>{copy.detail.overview}</h2></div><div className="case-reading"><p>{d.problem}</p></div></section>
    <section className="case-section" id="architecture"><div className="case-head"><Eyebrow>{copy.detail.architecture}</Eyebrow><h2>{copy.detail.stages}</h2></div>
      <div className="architecture-controls" role="group" aria-label={copy.detail.stages}>{d.stages.map(([title], i) => <button key={i} onClick={() => setStage(i)} aria-pressed={stage === i} aria-controls="weather-stage-panel" className={stage === i ? 'selected' : ''}><span>0{i + 1}</span><strong>{['Source', 'Bronze', 'Silver', 'Gold'][i]}</strong><small>{title}</small><ArrowUpRight size={17} /></button>)}</div>
      <div className="architecture-explanation" id="weather-stage-panel" aria-live="polite" aria-atomic="true"><span>{copy.detail.selected} 0{stage + 1}</span><p>{d.stages[stage][1]}</p></div>
    </section>
    <section className="case-grid case-section" id="quality"><div className="case-side"><Eyebrow>{copy.detail.quality}</Eyebrow><h2>{copy.detail.qualityTitle}</h2></div><div className="case-reading">{d.quality.map((p, i) => <div className="case-point" key={i}><span>0{i + 1}</span><p>{p}</p></div>)}</div></section>
    <section className="case-grid case-section"><div className="case-side"><Eyebrow>{copy.detail.delivery}</Eyebrow><h2>Superset &amp; Telegram</h2></div><div className="case-reading">{d.serving.map((p, i) => <div className="case-point" key={i}><span>0{i + 1}</span><p>{p}</p></div>)}</div></section>
    <CaseDecisions title={copy.detail.tradeoffs} items={d.decisions} />
    <div className="case-limits" id="scope" tabIndex={-1} role="region" aria-label={copy.detail.scope}><Eyebrow>{copy.detail.scope}</Eyebrow><p>{d.limitations}</p><ExternalLink to={profile.weatherRepository} className="case-source">{d.repoLabel}<ArrowUpRight size={16} /></ExternalLink></div>
  </>;
}
