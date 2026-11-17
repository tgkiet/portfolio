import type { Copy } from '../../content';
import { ArrowUpRight } from 'lucide-react';
import { Eyebrow, LocalLink, Reveal } from '../../components/ui/Primitives';
import { ui, jobs, employers } from '../../content';

export function Experience({ copy }: { copy: Copy }) {
  const t = copy.experience;
  const lang = copy === ui.vi ? 'vi' : 'en';
  return <section className="section" id="experience"><div className="container split">
    <Reveal className="section-heading"><Eyebrow>{t.tag}</Eyebrow><h2>{t.title}</h2><p>{t.intro}</p></Reveal>
    <div className="experience-list">{employers.map(company => <Reveal className="employer" key={company.name}>
      <div className="employer-title"><h3>{company.name}</h3><span>{company.period[lang]}</span></div>
      <p className="employer-name">{company.fullName}</p>
      {company.roles.map(id => {
        const job = jobs[id];
        return <LocalLink to={'/experience/' + id} className="role" key={id}>
          <h4>{job[lang].role}<ArrowUpRight size={17} aria-hidden="true" /></h4>
          <div className="role-meta"><span>{job.period[lang]}</span><span>{job.employmentType[lang]}</span></div>
          <p>{job[lang].summary}</p>
        </LocalLink>;
      })}
    </Reveal>)}</div>
  </div></section>;
}
