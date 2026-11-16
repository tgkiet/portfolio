import type { Copy } from '../../content';
import { ArrowUpRight } from 'lucide-react';
import { Eyebrow, LocalLink, Reveal } from '../../components/ui/Primitives';
import { ui } from '../../content';

export function Experience({ copy }: { copy: Copy;}) {
  const t = copy.experience;
  return <section className="section" id="experience"><div className="container split">
    <Reveal className="section-heading"><Eyebrow>{t.tag}</Eyebrow><h2>{t.title}</h2><p>{t.intro}</p></Reveal>
    <div className="experience-list"><Reveal className="employer"><div className="employer-title"><h3>Bosch</h3><time>Aug 2026 {copy === ui.vi ? 'đến' : 'to'} {t.present.toLowerCase()}</time></div>
      <LocalLink to="/experience/bosch" className="role"><strong>{t.bosch}<ArrowUpRight size={17} /></strong><p>{t.boschBody}</p></LocalLink></Reveal>
      <Reveal className="employer"><div className="employer-title"><h3>SGOD Solution and Technology</h3><time>{copy === ui.vi ? '03/2025 đến 03/2026' : 'Mar 2025 to Mar 2026'}</time></div>
        <LocalLink to="/experience/sgoddata" className="role"><strong>{t.data}<ArrowUpRight size={17} /></strong><time>{copy === ui.vi ? '09/2025 đến 03/2026' : 'Sep 2025 to Mar 2026'}</time><p>{t.dataBody}</p></LocalLink>
        <LocalLink to="/experience/backend" className="role"><strong>{t.backend}<ArrowUpRight size={17} /></strong><time>{copy === ui.vi ? '03/2025 đến 08/2025' : 'Mar 2025 to Aug 2025'}</time><p>{t.backendBody}</p></LocalLink>
      </Reveal>
    </div></div></section>;
}
