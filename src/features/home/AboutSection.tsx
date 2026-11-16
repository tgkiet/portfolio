import type { Copy } from '../../content';
import { Database } from 'lucide-react';
import { Eyebrow, Reveal } from '../../components/ui/Primitives';
import { profile, toolGroups, ui } from '../../content';

export function About({ copy }: { copy: Copy;}) {
  const t = copy.about, e = profile.education;
  return <section className="section" id="about"><div className="container"><Reveal className="about-intro"><div><Eyebrow>{t.tag}</Eyebrow><h2>{t.title}</h2></div><p>{t.body}</p></Reveal>
    <div className="about-content"><Reveal className="education-panel"><div className="education-marker"><Database size={39} strokeWidth={1.25} /><span>{t.education}</span></div><h3>{e.degree}</h3><p className="university">{e.institution}</p><div className="education-meta"><span>{e.start} {copy === ui.vi ? 'đến' : 'to'} {e.graduation} ({t.expected})</span><span>{t.gpa} {e.gpa}</span></div></Reveal>
      <Reveal className="toolkit"><Eyebrow>{t.tools}</Eyebrow><p className="toolkit-intro">{t.toolIntro}</p><div className="tool-grid">{toolGroups.map((g, i) => <div className="tool-group" key={i}><div className="toolgroup-title"><span>0{i + 1}</span><strong>{t.groups[i]}</strong></div><p>{g.tools.join(' · ')}</p><small>{g.context[copy === ui.vi ? 'vi' : 'en']}</small></div>)}</div></Reveal></div>
  </div></section>;
}
