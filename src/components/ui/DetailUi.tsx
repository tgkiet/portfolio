import { ArrowLeft } from 'lucide-react';
import { useReducedMotion } from 'framer-motion';
import { focusSection } from '../../app/navigation';
import { Reveal, Eyebrow, LocalLink } from '../../components/ui/Primitives';
import type { Copy } from '../../content';

export function CaseHeader({ tag, title, intro }: { tag: string; title: string; intro: string; copy?: Copy;}) {
  return <Reveal className="case-header"><Eyebrow>{tag}</Eyebrow><h1 tabIndex={-1} id="detail-title">{title}</h1><p>{intro}</p></Reveal>;
}

export function PageBack({ copy, to, onBack, label }: { copy: Copy; to: string; onBack?: () => void; label?: string }) {
  return <LocalLink to={to} className="page-back" onClick={event => {
    if (!onBack || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    onBack();
  }}><ArrowLeft size={18} aria-hidden="true" />{label ?? copy.detail.back}</LocalLink>;
}

export function CaseContents({ label, items }: { label: string; items: [string, string][] }) {
  const reduced = useReducedMotion();
  return <nav className="case-contents" aria-label={label}>{items.map(([id, text]) => <button type="button" key={id} onClick={() => focusSection(id, Boolean(reduced))}>{text}</button>)}</nav>;
}

export function CaseDecisions({ title, items }: { title: string; items: string[][] }) {
  return <section className="case-section" id="decisions"><div className="case-head"><h2>{title}</h2></div><div className="decisions-grid">{items.map(([heading, text]) => <div key={heading}><h3>{heading}</h3><p>{text}</p></div>)}</div></section>;
}
