import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { ChevronDown, Mouse } from 'lucide-react';
import type { Copy } from '../../content';
import { typeGreeting } from './opening';

const asset = (path: string) => `${import.meta.env.BASE_URL}assets/coastal/${path}`;
const motionQuery = '(prefers-reduced-motion: reduce)';
const revealDuration = 1000;

type Phase = 'welcome' | 'reveal' | 'settled';
type Props = {
  copy: Copy;
  eagerArtwork: boolean;
  playOpening: boolean;
  enteredHomepage: boolean;
  onOpeningConsumed: () => void;
  onExplore: () => void;
};

function Artwork({ soft = false, eager }: { soft?: boolean; eager: boolean }) {
  return <picture className={soft ? 'intro-picture intro-picture-soft' : 'intro-picture'} aria-hidden="true">
    <source media="(max-width: 600px), (max-width: 850px) and (orientation: portrait)" srcSet={`${asset('background/hero-mobile-720.webp')} 720w, ${asset('background/hero-mobile-941.webp')} 941w`} sizes="100vw" />
    <img src={asset('background/hero-desktop-1672.webp')} srcSet={`${asset('background/hero-desktop-800.webp')} 800w, ${asset('background/hero-desktop-1200.webp')} 1200w, ${asset('background/hero-desktop-1672.webp')} 1672w`} sizes="(max-aspect-ratio: 1672/941) 178svh, 100vw" alt="" width="1672" height="941" fetchPriority={eager ? 'high' : 'auto'} onError={event => { event.currentTarget.hidden = true; }} />
  </picture>;
}

function Greeting({ lines, revealing, onReveal }: {
  lines: readonly string[];
  revealing: boolean;
  onReveal: () => void;
}) {
  const [typed, setTyped] = useState<string[]>([]);
  useEffect(() => typeGreeting(lines, (line, text) => {
    setTyped(previous => [...previous.slice(0, line), text]);
  }, onReveal), [lines, onReveal]);

  return <div className="intro-greeting">
    <p className="sr-only">{lines.join(' ')}</p>
    <div className="intro-greeting-lines" aria-hidden="true">
      {lines.map((line, index) => <div className="intro-greeting-line" key={line}>
        <span className="intro-greeting-space">{line}</span>
        <span>
          {typed[index]}
          {!revealing && index === Math.max(0, typed.length - 1) && <i className="intro-caret" />}
        </span>
      </div>)}
    </div>
  </div>;
}

/** The opening layers share the Cover's layout and never control document scrolling. */
export function Intro({ copy, eagerArtwork, playOpening, enteredHomepage, onOpeningConsumed, onExplore }: Props) {
  const cover = useRef<HTMLElement>(null);
  const [loadArtwork, setLoadArtwork] = useState(eagerArtwork);
  const [letteringFailed, setLetteringFailed] = useState(false);
  const [step, setStep] = useState<Phase>(() => playOpening && !window.matchMedia(motionQuery).matches ? 'welcome' : 'settled');
  const [greeting] = useState(() => copy.intro.lines);
  const phase = enteredHomepage ? 'settled' : step;
  const reveal = useCallback(() => setStep('reveal'), []);

  useLayoutEffect(() => {
    if (playOpening) onOpeningConsumed();
  }, [playOpening, onOpeningConsumed]);

  useEffect(() => {
    if (phase === 'settled') return;
    const preference = window.matchMedia(motionQuery);
    const settleIfReduced = () => { if (preference.matches) setStep('settled'); };
    settleIfReduced();
    preference.addEventListener('change', settleIfReduced);
    return () => preference.removeEventListener('change', settleIfReduced);
  }, [phase]);

  useEffect(() => {
    if (phase !== 'reveal') return;
    const timer = setTimeout(() => setStep('settled'), revealDuration);
    return () => clearTimeout(timer);
  }, [phase]);

  useEffect(() => {
    if (loadArtwork || !cover.current) return;
    const observer = new IntersectionObserver(entries => {
      if (entries.some(entry => entry.isIntersecting && entry.intersectionRect.height > 0)) {
        setLoadArtwork(true);
        observer.disconnect();
      }
    }, { threshold: .001 });
    observer.observe(cover.current);
    return () => observer.disconnect();
  }, [loadArtwork]);

  return <section ref={cover} className="intro-cover" aria-label={copy.intro.label} data-opening={phase}>
    {loadArtwork && <Artwork eager={eagerArtwork} />}
    {loadArtwork && phase !== 'settled' && <Artwork soft eager={eagerArtwork} />}
    <div className="intro-brand container header-inner">
      <img src={asset('branding/logo-horizontal-dark.svg')} alt="gkinocean" width="913" height="147" />
    </div>
    <div className="intro-stage">
      {phase !== 'settled' && <Greeting lines={greeting} revealing={phase === 'reveal'} onReveal={reveal} />}
      <div className="intro-identity">
        <div className="intro-name">
          <img className="intro-orbit" src={asset('branding/hero-orbit.svg')} alt="" width="680" height="190" aria-hidden="true" />
          {letteringFailed
            ? <span className="intro-name-fallback">{copy.intro.name}</span>
            : <img className="intro-lettering" src={asset('branding/name-lettering.svg')} alt={copy.intro.name} width="615" height="122" onError={() => setLetteringFailed(true)} />}
        </div>
        <p className="intro-role">{copy.intro.role}</p>
      </div>
    </div>
    <button type="button" className="intro-explore" onClick={onExplore} aria-controls="main">
      <Mouse className="intro-mouse" size={25} strokeWidth={1.35} aria-hidden="true" />
      <ChevronDown className="intro-chevron" size={24} strokeWidth={1.5} aria-hidden="true" />
      <span>{copy.intro.explore}</span>
    </button>
  </section>;
}
