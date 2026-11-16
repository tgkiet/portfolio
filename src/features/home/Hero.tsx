import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { Eyebrow, Reveal } from '../../components/ui/Primitives';
import { Foundry } from './Foundry';
import type { Copy, ScrollToSection } from '../../content';

export function Hero({ copy, scrollTo }: { copy: Copy; scrollTo: ScrollToSection;}) {
  const hero = copy.hero;
  return <section className="container hero" id="top"><Reveal className="hero-copy">
    <Eyebrow>{hero.eyebrow}</Eyebrow>
    <h1>{hero.line1}<br /><em>{hero.line2}</em></h1>
    <p>{hero.body}</p>
    <div className="hero-actions"><button className="button-main" type="button" onClick={() => scrollTo('work')}>{hero.cta}<ArrowUpRight size={17} aria-hidden="true" /></button><button className="button-text" type="button" onClick={() => scrollTo('experience')}>{hero.experience}<ArrowRight size={16} aria-hidden="true" /></button></div>
    <div className="hero-details"><span className="presence-dot" />{hero.location}<span className="hero-divider" />PYTHON · SQL · DATA SYSTEMS</div>
  </Reveal><Reveal className="hero-art" delay={.1}><Foundry copy={copy} /></Reveal></section>;
}

// Artwork is deliberately illustrative, not a fabricated screenshot of deployed tools.
