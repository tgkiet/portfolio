import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Eyebrow } from '../ui/Primitives';
import type { Copy } from '../../content';

export function Intro({ copy, onDone }: { copy: Copy; onDone: () => void ;}) {
  const reduce = useReducedMotion(); const [typed, setTyped] = useState(''); const all = copy.intro.lines.join('\n'); const skip = useRef<HTMLButtonElement | null>(null); const heading = useRef<HTMLHeadingElement | null>(null);
  useEffect(() => {
    const old = document.activeElement as HTMLElement | null; document.body.classList.add('intro-visible'); heading.current?.focus(); let timer: ReturnType<typeof setTimeout> | undefined, i = 0;
    if (reduce) { setTyped(all); timer = setTimeout(onDone, 1050) ;}
    else { const type = () => { if (i < all.length) { const char = all[i++]; setTyped(all.slice(0, i)); timer = setTimeout(type, char === '\n' ? 260 : char === '.' || char === '?' ? 200 : 43) ;} else timer = setTimeout(onDone, 1050) ;}; type() ;}
    return () => { clearTimeout(timer); document.body.classList.remove('intro-visible'); old?.focus?.() ;};
  }, [all, reduce, onDone]);
  useEffect(() => { const key = (e: KeyboardEvent) => { if (e.key === 'Escape') onDone(); if (e.key === 'Tab') { e.preventDefault(); skip.current?.focus() ;} }; window.addEventListener('keydown', key); return () => window.removeEventListener('keydown', key) ;}, [onDone]);
  return <div className="intro-screen" role="dialog" aria-modal="true" aria-label={copy.intro.label}><div className="container intro-inner"><Eyebrow>{copy.intro.label}</Eyebrow><h1 ref={heading} tabIndex={-1} aria-label={all}><span aria-hidden="true">{typed}</span><span className="typing-caret" aria-hidden="true" /></h1><button ref={skip} type="button" onClick={onDone}>{copy.intro.skip}<ArrowRight size={16} /></button></div></div>;
}
