import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { profile, projects } from '../../content';
import { ExternalLink, Eyebrow } from '../../components/ui/Primitives';
import { CaseHeader } from '../../components/ui/DetailUi';
import { WeatherArt } from './Artwork';
import type { Copy, Language } from '../../content';

export function WeatherCase({ lang, copy }: { lang: Language; copy: Copy;}) {
  const d = projects.weather[lang]; const [stage, setStage] = useState(0); const reduce = useReducedMotion();
  return <><CaseHeader copy={copy} tag={copy.work.personal} title={d.title} intro={d.intro} />
    <div className="case-visual"><WeatherArt large /></div>
    <div className="case-stats">{d.stats.map(([number, label]) => <div key={label}><strong>{number}</strong><span>{label}</span></div>)}</div>
    <section className="case-grid"><div className="case-side"><Eyebrow>{copy.detail.problem}</Eyebrow><h2>{copy.detail.overview}</h2></div><div className="case-reading"><p>{d.problem}</p></div></section>
    <section className="case-section"><div className="case-head"><Eyebrow>{copy.detail.architecture}</Eyebrow><h2>{copy.detail.stages}</h2></div>
      <div className="architecture-controls" role="group" aria-label="Weather pipeline stages">{d.stages.map(([title], i) => <button key={i} onClick={() => setStage(i)} aria-pressed={stage === i} className={stage === i ? 'selected' : ''}><span>0{i + 1}</span><strong>{['Source', 'Bronze', 'Silver', 'Gold'][i]}</strong><small>{title}</small><ArrowUpRight size={17} /></button>)}</div>
      <AnimatePresence mode="wait"><motion.div key={stage} className="architecture-explanation" initial={reduce ? false : { opacity: 0, y: 9 }} animate={{ opacity: 1, y: 0 }} exit={reduce ? undefined : { opacity: 0, y: -5 }} transition={{ duration: reduce ? 0 : .2 }}><span>{copy.detail.selected} 0{stage + 1}</span><p>{d.stages[stage][1]}</p></motion.div></AnimatePresence>
    </section>
    <section className="case-grid case-section"><div className="case-side"><Eyebrow>{copy.detail.quality}</Eyebrow><h2>{lang === 'en' ? 'Checks before charts' : 'Kiểm tra trước khi hiển thị'}</h2></div><div className="case-reading">{d.quality.map((p, i) => <div className="case-point" key={i}><span>0{i + 1}</span><p>{p}</p></div>)}</div></section>
    <section className="case-grid case-section"><div className="case-side"><Eyebrow>{copy.detail.delivery}</Eyebrow><h2>Superset &amp; Telegram</h2></div><div className="case-reading">{d.serving.map((p, i) => <div className="case-point" key={i}><span>0{i + 1}</span><p>{p}</p></div>)}</div></section>
    <div className="case-limits"><Eyebrow>{copy.detail.scope}</Eyebrow><p>{d.limitations}</p><ExternalLink to={profile.weatherRepository} className="case-source">{d.repoLabel}<ArrowUpRight size={16} /></ExternalLink></div>
  </>;
}
