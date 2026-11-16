import { useEffect, useState } from 'react';
import { ArrowUpRight, Download, Menu, Moon, Sun, X } from 'lucide-react';
import { LocalLink } from '../ui/Primitives';
import type { Copy, Language, Theme, ScrollToSection, HomeSection } from '../../content';

const cvUrl = `${import.meta.env.BASE_URL}Tran_Gia_Kiet_CV.pdf`;
type HeaderProps = { copy: Copy; lang: Language; theme: Theme; setLang: (lang: Language) => void; setTheme: (theme: Theme) => void; route: string; scrollTo: ScrollToSection;};
export function Header({ copy, lang, theme, setLang, setTheme, route, scrollTo }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  useEffect(() => setMenuOpen(false), [route]);
  const links = [['work', copy.nav.work], ['experience', copy.nav.experience], ['research', copy.nav.research], ['about', copy.nav.about]] as const;
  function section(name: HomeSection) { scrollTo(name); setMenuOpen(false) ;}
  return <header className="site-header"><div className="container header-inner">
    <button className="logo" onClick={() => section('top')} aria-label={copy.nav.home}>kiet<span>.</span></button>
    <nav className="main-navigation" aria-label="Primary navigation">
      {links.slice(0, 3).map(([id, label]) => <button key={id} type="button" onClick={() => section(id)}>{label}</button>)}
      <LocalLink to="/notes">{copy.nav.notes}</LocalLink>
    </nav>
    <div className="header-tools">
      <a className="resume-tool" href={cvUrl} download="Tran_Gia_Kiet_CV.pdf" aria-label={copy.nav.resume}><Download size={15} aria-hidden="true" /><span>{copy.nav.resume}</span></a>
      <button className="square-tool language" onClick={() => setLang(lang === 'en' ? 'vi' : 'en')} aria-label={lang === 'en' ? 'Switch language to Vietnamese' : 'Đổi sang tiếng Anh'}>{lang.toUpperCase()}</button>
      <button className="square-tool" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')} aria-label={theme === 'dark' ? 'Use light mode' : 'Dùng giao diện tối'}>{theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}</button>
      <button className="square-tool nav-toggle" aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen} aria-controls="mobile-navigation" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X size={19} /> : <Menu size={19} />}</button>
    </div>
  </div>
    <nav className={menuOpen ? 'mobile-navigation open' : 'mobile-navigation'} id="mobile-navigation" aria-label="Mobile navigation" hidden={!menuOpen}>
      {links.map(([id, label]) => <button key={id} onClick={() => section(id)}>{label}<ArrowUpRight size={17} /></button>)}
      <LocalLink to="/notes" onClick={() => setMenuOpen(false)}>{copy.nav.notes}<ArrowUpRight size={17} /></LocalLink>
      <a href={cvUrl} download="Tran_Gia_Kiet_CV.pdf" onClick={() => setMenuOpen(false)}>{copy.nav.resume}<Download size={17} /></a>
    </nav>
  </header>;
}
