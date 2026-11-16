import type { Copy } from '../../content';
import { ArrowUpRight } from 'lucide-react';
import { Eyebrow, ExternalLink, Reveal } from '../../components/ui/Primitives';
import { research, ui } from '../../content';

export function Research({ copy }: { copy: Copy;}) {
  const t = copy.research;
  return <section className="section" id="research"><div className="container split"><Reveal className="section-heading"><Eyebrow>{t.tag}</Eyebrow><h2>{t.title}</h2><p>{t.intro}</p></Reveal>
    <div className="research-list">{research.map((r, i) => <Reveal as="article" key={r.venue} className="research-item" delay={i * .04}><div className="research-date"><span>{r.year}</span><span>{r.venue}</span></div><div className="research-body"><h3>{'award' in r && r.award && <span className="award-label">{r.award[copy === ui.vi ? 'vi' : 'en']} </span>}{r.title}</h3><p>{r.subtitle}</p><ExternalLink to={r.url}>{'award' in r && r.award ? t.award : t.read}<ArrowUpRight size={15} /></ExternalLink></div></Reveal>)}</div>
  </div></section>;
}
