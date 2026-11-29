import { ArrowRight } from 'lucide-react';
import type { Copy, ScrollToSection } from '../../content';
import { Reveal } from '../../components/ui/Primitives';
import { Hero } from './Hero';
import { Foundry } from './Foundry';
import { Work } from './WorkSection';
import { Experience } from './ExperienceSection';
import { Research } from './ResearchSection';
import { About } from './AboutSection';
import { Contact } from './ContactSection';

export default function Home({ copy, scrollTo }: { copy: Copy; scrollTo: ScrollToSection }) {
  return (
    <main id="main" tabIndex={-1}>
      <Hero copy={copy} scrollTo={scrollTo} />
      <section className="section portfolio-introduction" id="portfolio" aria-labelledby="portfolio-introduction">
        <div className="container split">
          <Reveal className="section-heading">
            <h2 id="portfolio-introduction">{copy.hero.introduction}</h2>
            <p>{copy.hero.body}</p>
            <button className="portfolio-experience" type="button" onClick={() => scrollTo('experience')}>
              {copy.hero.experience}<ArrowRight size={16} aria-hidden="true" />
            </button>
            <div className="portfolio-details">
              <span className="presence-dot" aria-hidden="true" />
              {copy.hero.location}
              <span className="portfolio-details-divider" aria-hidden="true" />
              PYTHON · SQL · DATA SYSTEMS
            </div>
          </Reveal>
          <Reveal delay={.1}><Foundry copy={copy} /></Reveal>
        </div>
      </section>
      <Work copy={copy} />
      <Experience copy={copy} />
      <Research copy={copy} />
      <About copy={copy} />
      <Contact copy={copy} scrollTo={scrollTo} />
    </main>
  );
}
