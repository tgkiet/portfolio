import { projects } from '../../content';
import { Eyebrow } from '../../components/ui/Primitives';
import { CaseHeader } from '../../components/ui/DetailUi';
import { TikiArt } from './Artwork';
import type { Copy, Language } from '../../content';

export function TikiCase({ lang, copy }: { lang: Language; copy: Copy;}) {
  const d = projects.tiki[lang]; return <><CaseHeader tag={copy.work.internship} title={d.title} intro={d.intro} /><div className="case-visual"><TikiArt large /></div>
    <section className="case-grid"><div className="case-side"><Eyebrow>{copy.detail.problem}</Eyebrow><h2>{lang === 'en' ? 'A slow browser changes the workload' : 'Selenium chạy lâu thay đổi cách xử lý'}</h2></div><div className="case-reading"><p>{d.problem}</p></div></section>
    <section className="case-section"><div className="case-head"><Eyebrow>{copy.detail.architecture}</Eyebrow><h2>{lang === 'en' ? 'From catalog to storage' : 'Từ danh mục đến lưu trữ'}</h2></div><div className="tiki-stages">{d.steps.map(([title, body], i) => <div key={title}><span>0{i + 1}</span><h3>{title}</h3><p>{body}</p></div>)}</div></section>
    <section className="case-section"><div className="case-head"><Eyebrow>{copy.detail.decisions}</Eyebrow><h2>{lang === 'en' ? 'Make retrying safer' : 'Để xử lý lại an toàn hơn'}</h2></div><div className="decisions-grid">{d.decisions.map(([a, b], i) => <div key={i}><span>{a}</span><p>{b}</p></div>)}</div></section>
    <div className="case-limits"><Eyebrow>{copy.detail.scope}</Eyebrow><p>{d.limitations}</p></div>
  </>;
}
