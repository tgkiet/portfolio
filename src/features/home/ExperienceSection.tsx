import type { Copy } from '../../content';
import { ArrowUpRight } from 'lucide-react';
import { Eyebrow, LocalLink, Reveal } from '../../components/ui/Primitives';
import { ui, jobs, employers } from '../../content';

export function Experience({ copy }: { copy: Copy }) {
  const t = copy.experience;
  const lang = copy === ui.vi ? 'vi' : 'en';

  return <section className="section experience-section" id="experience">
    <div className="container">
      <Reveal className="section-heading">
        <Eyebrow>{t.tag}</Eyebrow>
        <h2>{t.title}</h2>
        <p>{t.intro}</p>
      </Reveal>
      <div className="experience-list">
        {employers.map(company => {
          const showPeriod = company.roles.length > 1 || company.period[lang] !== jobs[company.roles[0]].period[lang];

          return <Reveal as="article" className="employer" key={company.name}>
            <div className="employer-identity">
              <h3>{company.name}</h3>
              <p className="employer-name" lang="en">{company.fullName}</p>
              {showPeriod && <p className="employer-period">{company.period[lang]}</p>}
            </div>
            <div className="employer-roles">
              {company.roles.map(id => {
                const job = jobs[id];
                const titleId = `home-role-${id}`;
                return <LocalLink to={'/experience/' + id} className="role" key={id} aria-labelledby={titleId}>
                  <h4 id={titleId}>{job[lang].role}<ArrowUpRight size={17} aria-hidden="true" /></h4>
                  <div className="role-meta"><span>{job.period[lang]}</span><span>{job.employmentType[lang]}</span></div>
                  <p>{job[lang].summary}</p>
                </LocalLink>;
              })}
            </div>
          </Reveal>;
        })}
      </div>
    </div>
  </section>;
}
