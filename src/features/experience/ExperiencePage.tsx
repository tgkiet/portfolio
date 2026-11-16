import { ArrowUpRight } from 'lucide-react';
import { jobs, isJobId } from '../../content';
import type { Copy, Language, ScrollToSection } from '../../content';
import { Eyebrow, LocalLink } from '../../components/ui/Primitives';
import { CaseHeader, PageBack } from '../../components/ui/DetailUi';
import { NotFound } from '../../components/ui/NotFound';
import { RoleIllustration } from './RoleIllustration';

export default function ExperiencePage({ id, lang, copy, scrollTo }: { id: string; lang: Language; copy: Copy; scrollTo: ScrollToSection;}) {
  if (!isJobId(id)) return <NotFound copy={copy} />;
  const job = jobs[id]; const d = job[lang];
  return <main id="main" tabIndex={-1} className="subpage"><div className="container"><PageBack copy={copy} to="/" onBack={() => scrollTo('experience')} label={copy.detail.experienceBack} />
    <CaseHeader tag={job.company + ' · ' + job.period[lang]} title={d.role} intro={d.summary} />
    <RoleIllustration id={id} copy={copy} />
    <section className="case-grid case-section"><div className="case-side"><Eyebrow>{copy.detail.work}</Eyebrow><h2>{job.company}</h2></div><div className="case-reading">{d.points.map(([title, text], i) => <div className="job-point" key={title}><span>0{i + 1}</span><div><h3>{title}</h3><p>{text}</p></div></div>)}</div></section>
    <div className="case-grid case-section"><div className="case-side"><Eyebrow>{copy.detail.stack}</Eyebrow></div><div className="case-reading"><div className="stack-tags">{job.stack.map(s => <span key={s}>{s}</span>)}</div><p className="confidentiality">{d.note}</p>{'related' in job && job.related && <LocalLink to={'/projects/' + job.related} className="case-source">{copy.detail.related}<ArrowUpRight size={17} /></LocalLink>}</div></div>
    <div className="end-back"><PageBack copy={copy} to="/" onBack={() => scrollTo('experience')} label={copy.detail.experienceBack} /></div>
  </div></main>;
}
