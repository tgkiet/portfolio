import { Eyebrow, Reveal } from '../../components/ui/Primitives';
import { profile, toolGroups, ui } from '../../content';
import type { Copy } from '../../content';

export function About({ copy }: { copy: Copy }) {
  const t = copy.about;
  const e = profile.education;
  const lang = copy === ui.vi ? 'vi' : 'en';
  const [score, scale] = e.gpa.split('/');

  return <section className="section about-section" id="about">
    <div className="container">
      <Reveal className="section-heading">
        <Eyebrow>{t.tag}</Eyebrow>
        <h2>{t.title}</h2>
      </Reveal>
      <div className="about-content">
        <Reveal className="about-profile">
          <p className="about-intro">{t.body}</p>
          <div className="education-panel">
            <h3>{t.education}</h3>
            <h4 lang="en">{e.degree}</h4>
            <p lang="en">{e.institution}</p>
            <p className="education-range">{e.range[lang]}</p>
            <p className="education-gpa">
              <span className="education-gpa-label">{t.gpa}</span>{' '}
              <strong>{score}</strong><span className="education-gpa-scale">/{scale}</span>
            </p>
          </div>
        </Reveal>
        <Reveal className="toolkit">
          <h3>{t.tools}</h3>
          <ul className="tool-list" role="list">
            {toolGroups.map((group, index) => <li className="tool-group" key={t.groups[index]}>
              <h4>{t.groups[index]}</h4>
              <p>{group.tools.join(', ')}</p>
              <p className="tool-context">{group.context[lang]}</p>
            </li>)}
          </ul>
        </Reveal>
      </div>
    </div>
  </section>;
}
