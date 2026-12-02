import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { ChevronDown, Mouse } from 'lucide-react';
import type { Copy } from '../../content';
import { typeGreeting } from './opening';

const asset = (path: string) => `${import.meta.env.BASE_URL}assets/coastal/${path}`;
const motionQuery = '(prefers-reduced-motion: reduce)';
const portraitArtwork = '(max-width: 600px), (max-width: 850px) and (orientation: portrait)';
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

function Artwork({ eager, onReady }: { eager: boolean; onReady: (ready: boolean) => void }) {
  return <picture className="intro-picture" aria-hidden="true">
    <source media={portraitArtwork} srcSet={`${asset('background/hero-mobile-720.webp')} 720w, ${asset('background/hero-mobile-941.webp')} 941w`} sizes="100vw" />
    <img
      src={asset('background/hero-desktop-1672.webp')}
      srcSet={`${asset('background/hero-desktop-800.webp')} 800w, ${asset('background/hero-desktop-1200.webp')} 1200w, ${asset('background/hero-desktop-1672.webp')} 1672w`}
      sizes="(max-aspect-ratio: 1672/941) 178svh, 100vw"
      alt=""
      width="1672"
      height="941"
      fetchPriority={eager ? 'high' : 'auto'}
      onLoad={() => onReady(true)}
      onError={() => onReady(false)}
    />
  </picture>;
}

function SoftArtwork({ onFaded }: { onFaded: () => void }) {
  return <picture className="intro-picture intro-picture-soft" aria-hidden="true" onTransitionEnd={event => {
    if (event.target === event.currentTarget && event.propertyName === 'opacity') onFaded();
  }}>
    <source media={portraitArtwork} srcSet={asset('background/hero-soft-mobile.webp')} />
    <img
      src={asset('background/hero-soft-desktop.webp')}
      alt=""
      width="360"
      height="203"
      fetchPriority="high"
      onLoad={event => { event.currentTarget.dataset.ready = ''; }}
      onError={event => { delete event.currentTarget.dataset.ready; }}
    />
  </picture>;
}

function Greeting({ lines, onReveal }: {
  lines: readonly string[];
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
          {index === Math.max(0, typed.length - 1) && <i className="intro-caret" />}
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
  const [showSoftArtwork, setShowSoftArtwork] = useState(() => playOpening && !window.matchMedia(motionQuery).matches);
  const [step, setStep] = useState<Phase>(showSoftArtwork ? 'welcome' : 'settled');
  const [sharpReady, setSharpReady] = useState(false);
  const [greeting] = useState(() => copy.intro.lines);
  const phase = enteredHomepage ? 'settled' : step;
  const reveal = useCallback(() => setStep('reveal'), []);

  useLayoutEffect(() => {
    if (playOpening) onOpeningConsumed();
  }, [playOpening, onOpeningConsumed]);

  useEffect(() => {
    const preference = window.matchMedia(motionQuery);
    const settleIfReduced = () => {
      if (preference.matches) {
        setShowSoftArtwork(false);
        setStep('settled');
      }
    };
    settleIfReduced();
    preference.addEventListener('change', settleIfReduced);
    return () => preference.removeEventListener('change', settleIfReduced);
  }, []);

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

  return <section ref={cover} className="intro-cover" aria-label={copy.intro.label} data-opening={phase} data-sharp-ready={sharpReady ? '' : undefined}>
    {loadArtwork && showSoftArtwork && <SoftArtwork onFaded={() => {
      if (sharpReady) setShowSoftArtwork(false);
    }} />}
    {loadArtwork && <Artwork eager={eagerArtwork && !showSoftArtwork} onReady={setSharpReady} />}
    <div className="intro-brand container header-inner">
      <img src={asset('branding/logo-horizontal-dark.svg')} alt="gkinocean" width="913" height="147" />
    </div>
    <div className="intro-stage">
      {phase !== 'settled' && <Greeting lines={greeting} onReveal={reveal} />}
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
