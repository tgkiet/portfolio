import { isProjectId } from '../../content';
import type { Copy, Language } from '../../content';
import { PageBack } from '../../components/ui/DetailUi';
import { WeatherCase } from './WeatherCase';
import { TikiCase } from './TikiCase';
import { NotFound } from '../../components/ui/NotFound';

export default function ProjectPage({ id, lang, copy }: { id: string; lang: Language; copy: Copy;}) {
  if (!isProjectId(id)) return <NotFound copy={copy} />;
  return <main id="main" tabIndex={-1} className="subpage"><div className="container"><PageBack copy={copy} to="/" />{id === 'weather' ? <WeatherCase lang={lang} copy={copy} /> : <TikiCase lang={lang} copy={copy} />}<div className="end-back"><PageBack copy={copy} to="/" /></div></div></main>;
}
