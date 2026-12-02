import { ArrowUpRight } from 'lucide-react';
import { Eyebrow, ExternalLink, Reveal } from '../../components/ui/Primitives';
import { research, ui } from '../../content';
import type { Copy } from '../../content';

const publications = research.filter(record => !record.award);
const honors = research.filter(record => record.award);

function EvidenceLink({ record, label }: { record: typeof research[number]; label: string }) {
  return <ExternalLink to={record.url} className="research-evidence">
    {label}<span className="sr-only" lang="en"> · {record.title}</span>
    <ArrowUpRight size={15} aria-hidden="true" />
  </ExternalLink>;
}

export function Research({ copy }: { copy: Copy }) {
  const t = copy.research;
  const lang = copy === ui.vi ? 'vi' : 'en';

  return <section className="section research-section" id="research">
    <div className="container">
      <Reveal className="section-heading">
        <Eyebrow>{t.tag}</Eyebrow>
        <h2>{t.title}</h2>
      </Reveal>
      <div className="research-content">
        <Reveal>
          <h3>{t.publications}</h3>
          <ol className="publication-list" role="list">
            {publications.map(record => <li key={record.id} className="publication-row">
              <div>
                <p className="research-date">{record.venue} · {record.date[lang]}</p>
                <h4 lang="en">{record.title}</h4>
                <p className="research-meta" lang="en">{record.subtitle}</p>
              </div>
              <EvidenceLink record={record} label={t.read} />
            </li>)}
          </ol>
        </Reveal>
        <Reveal>
          <h3>{t.honors}</h3>
          {honors.map(record => <article className="honor-panel" key={record.id}>
            <p className="research-date">{record.venue} · {record.date[lang]}</p>
            <p className="award-label">{record.award?.[lang]}</p>
            <h4 lang="en">{record.title}</h4>
            <p className="research-meta" lang="en">{record.subtitle}</p>
            <EvidenceLink record={record} label={t.award} />
          </article>)}
        </Reveal>
      </div>
    </div>
  </section>;
}
