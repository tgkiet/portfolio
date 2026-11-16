import { ArrowLeft } from 'lucide-react';
import { Reveal, Eyebrow, LocalLink } from '../../components/ui/Primitives';
import type { Copy } from '../../content';

export function CaseHeader({ tag, title, intro }: { tag: string; title: string; intro: string; copy?: Copy;}) {
  return <Reveal className="case-header"><Eyebrow>{tag}</Eyebrow><h1 tabIndex={-1} id="detail-title">{title}</h1><p>{intro}</p></Reveal>;
}

export function PageBack({ copy, to }: { copy: Copy; to: string;}) { return <LocalLink to={to} className="page-back"><ArrowLeft size={18} />{copy.detail.back}</LocalLink> ;}
