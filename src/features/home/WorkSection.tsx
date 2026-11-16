import type { Copy } from '../../content';
import { ArrowUpRight } from 'lucide-react';
import { Eyebrow, LocalLink, Reveal } from '../../components/ui/Primitives';
import { WeatherArt, TikiArt } from '../projects/Artwork';

export function Work({ copy }: { copy: Copy;}) {
  const w = copy.work;
  return <section className="section work-section" id="work"><div className="container">
    <Reveal className="work-intro"><div><Eyebrow>{w.tag}</Eyebrow><h2>{w.title}</h2></div><p>{w.intro}</p></Reveal>
    <Reveal className="project-showcase"><LocalLink to="/projects/weather" className="showcase-link"><WeatherArt copy={copy} /><div className="showcase-description"><div><Eyebrow>{w.personal} · AIRFLOW · DBT</Eyebrow><h3>{w.weather}</h3><p>{w.weatherBody}</p></div><span className="open-case">{w.view}<ArrowUpRight size={20} /></span></div></LocalLink></Reveal>
    <Reveal className="project-showcase reversed" delay={.04}><LocalLink to="/projects/tiki" className="showcase-link"><TikiArt copy={copy} /><div className="showcase-description"><div><Eyebrow>{w.internship} · KAFKA · SELENIUM</Eyebrow><h3>{w.tiki}</h3><p>{w.tikiBody}</p></div><span className="open-case">{w.view}<ArrowUpRight size={20} /></span></div></LocalLink></Reveal>
  </div></section>;
}
