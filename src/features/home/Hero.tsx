import { useState } from 'react';
import { ArrowDown, ArrowRight, BriefcaseBusiness, FileText, Layers } from 'lucide-react';
import { CvLink } from '../../components/ui/CvLink';
import { profile } from '../../content';
import type { Copy, ScrollToSection } from '../../content';

const assets = `${import.meta.env.BASE_URL}assets/coastal/`;
const background = `${assets}background/`;
const branding = `${assets}branding/`;

export function Hero({ copy, scrollTo }: { copy: Copy; scrollTo: ScrollToSection }) {
  const { hero } = copy;
  const [letteringFailed, setLetteringFailed] = useState(false);
  const [sceneFailed, setSceneFailed] = useState(false);

  return (
    <section className="coastal-hero" id="top" aria-labelledby="portfolio-name">
      <picture className="coastal-picture" aria-hidden="true">
        <source
          media="(max-width: 520px)"
          srcSet={`${background}hero-mobile-720.webp 720w, ${background}hero-mobile-941.webp 941w`}
          sizes="100vw"
          type="image/webp"
        />
        <img
          src={`${background}hero-desktop-1672.webp`}
          srcSet={`${background}hero-desktop-800.webp 800w, ${background}hero-desktop-1200.webp 1200w, ${background}hero-desktop-1672.webp 1672w`}
          sizes="max(100vw, 177.68svh)" width={1672} height={941} alt="" fetchPriority="high"
          hidden={sceneFailed} onError={() => setSceneFailed(true)} onLoad={() => setSceneFailed(false)}
        />
      </picture>

      <div className="coastal-copy">
        <p className="coastal-eyebrow">{hero.eyebrow}</p>
        <div className="coastal-lettering">
          <h1 id="portfolio-name" className="coastal-name">
            <span className={letteringFailed ? 'coastal-name-fallback' : 'sr-only'}>{profile.displayName}</span>
            {!letteringFailed && (
              <img src={`${branding}name-lettering.svg`} width={615} height={122} alt=""
                onError={() => setLetteringFailed(true)} />
            )}
          </h1>
          {!letteringFailed && (
            <img className="coastal-orbit" src={`${branding}hero-orbit.svg`} width={680} height={190} alt="" />
          )}
        </div>
        <p className="coastal-role">{hero.role}</p>
        <p className="coastal-slogan">{hero.slogan}</p>
        <div className="coastal-actions">
          <button className="coastal-primary" type="button" onClick={() => scrollTo('portfolio')}>
            <ArrowDown size={17} aria-hidden="true" />{hero.actions[0]}
          </button>
          <CvLink className="coastal-cv">
            <FileText size={18} aria-hidden="true" />{hero.actions[1]}
          </CvLink>
        </div>
      </div>

      <div className="coastal-cards">
        <button className="coastal-card" type="button" onClick={() => scrollTo('experience')}>
          <BriefcaseBusiness size={23} aria-hidden="true" />
          <span>{hero.cards[0]}</span>
          <ArrowRight size={19} aria-hidden="true" />
        </button>
        <button className="coastal-card" type="button" onClick={() => scrollTo('work')}>
          <Layers size={23} aria-hidden="true" />
          <span>{hero.cards[1]}</span>
          <ArrowRight size={19} aria-hidden="true" />
        </button>
      </div>
    </section>
  );
}
