import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { notes, isNoteId } from '../../content';
import type { Copy, Language } from '../../content';
import { LocalLink, Eyebrow, Reveal } from '../../components/ui/Primitives';
import { CaseHeader } from '../../components/ui/DetailUi';
import { NotFound } from '../../components/ui/NotFound';

export function NotesPage({ lang, copy }: { lang: Language; copy: Copy;}) {
  return <main id="main" className="subpage" tabIndex={-1}><div className="container"><LocalLink to="/" className="page-back"><ArrowLeft size={18} />{copy.nav.home}</LocalLink>
    <CaseHeader tag={copy.notes.tag} title={copy.notes.title} intro={copy.notes.intro} />
    <div className="notes-list">{Object.entries(notes).map(([key, value], i) => <Reveal key={key}><LocalLink className="note-card" to={'/notes/' + key}><span>0{i + 1}</span><div><Eyebrow>{value[lang].category}</Eyebrow><h2>{value[lang].title}</h2><p>{value[lang].summary}</p></div><ArrowUpRight size={21} /></LocalLink></Reveal>)}</div>
  </div></main>;
}

export function NotePage({ id, lang, copy }: { id: string; lang: Language; copy: Copy;}) {
  if (!isNoteId(id)) return <NotFound copy={copy} />;
  const d = notes[id][lang];
  return <main id="main" className="subpage" tabIndex={-1}><div className="container"><LocalLink className="page-back" to="/notes"><ArrowLeft size={18} />{copy.notes.back}</LocalLink>
    <CaseHeader tag={d.category} title={d.title} intro={d.summary} />
    <article className="note-article">{d.parts.map(([title, text], i) => <section key={title}><span>0{i + 1}</span><div><h2>{title}</h2><p>{text}</p></div></section>)}</article>
  </div></main>;
}
