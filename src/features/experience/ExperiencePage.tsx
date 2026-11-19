import { ArrowUpRight } from 'lucide-react';
import { jobs, employers, isJobId } from '../../content';
import type { Copy, Language, ScrollToSection } from '../../content';
import { LocalLink } from '../../components/ui/Primitives';
import { CaseContents, CaseHeader, PageBack } from '../../components/ui/DetailUi';
import { NotFound } from '../../components/ui/NotFound';
import { RoleIllustration } from './RoleIllustration';

export default function ExperiencePage({ id, lang, copy, scrollTo }: { id: string; lang: Language; copy: Copy; scrollTo: ScrollToSection }) {
  if (!isJobId(id)) return <NotFound copy={copy} />;
  const job = jobs[id];
  const d = job[lang];
  const company = employers.find(employer => employer.name === job.company)!;
  return <main id="main" tabIndex={-1} className="subpage experience-page"><div className="container">
    <PageBack copy={copy} to="/" onBack={() => scrollTo('experience')} label={copy.detail.experienceBack} />
    <CaseHeader tag={job.company + ' · ' + job.period[lang]} title={d.role} intro={'overview' in d ? d.overview : d.summary} />
    <div className="experience-meta"><span>{job.employmentType[lang]}</span><span>{job.location[lang]}</span><span>{company.fullName}</span></div>
    <CaseContents label={copy.detail.work} items={d.points.map(([title], i) => ['responsibility-' + (i + 1), title])} />
    <RoleIllustration id={id} lang={lang} copy={copy} />
    {d.points.map(([title, text], i) => <section className="case-grid case-section experience-responsibility" id={'responsibility-' + (i + 1)} key={title}>
      <div className="case-side"><h2>{title}</h2></div><div className="case-reading"><p>{text}</p></div>
    </section>)}
    <section className="case-grid case-section"><div className="case-side"><h2 className="experience-stack-title">{copy.detail.stack}</h2></div><div className="case-reading"><div className="stack-tags">{job.stack.map(s => <span key={s}>{s}</span>)}</div><p className="confidentiality">{d.note}</p>{'related' in job && job.related && <LocalLink to={'/projects/' + job.related} className="case-source">{copy.detail.related}<ArrowUpRight size={17} aria-hidden="true" /></LocalLink>}</div></section>
    <div className="end-back"><PageBack copy={copy} to="/" onBack={() => scrollTo('experience')} label={copy.detail.experienceBack} /></div>
  </div></main>;
}
