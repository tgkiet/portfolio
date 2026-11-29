import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Download, Menu, Moon, Sun, X } from 'lucide-react';
import { LocalLink } from '../ui/Primitives';
import { CvLink } from '../ui/CvLink';
import type { Copy, Language, Theme, ScrollToSection, HomeSection } from '../../content';

type HeaderProps = { copy: Copy; lang: Language; theme: Theme; setLang: (lang: Language) => void; setTheme: (theme: Theme) => void; route: string; scrollTo: ScrollToSection;};
export function Header({ copy, lang, theme, setLang, setTheme, route, scrollTo }: HeaderProps) {
  const toggle = useRef<HTMLButtonElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  useEffect(() => setMenuOpen(false), [route]);
  useEffect(() => {
    if (!menuOpen) return;
    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === 'Escape') { setMenuOpen(false); toggle.current?.focus(); }
    }
    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, [menuOpen]);
  const activeSection = route.startsWith('/projects/') ? 'work' : route.startsWith('/experience/') ? 'experience' : null;
  const scenic = route === '/';
  const logoVariant = scenic ? 'dark' : theme;
  const links = [['work', copy.nav.work], ['experience', copy.nav.experience], ['research', copy.nav.research], ['about', copy.nav.about]] as const;
  function section(name: HomeSection) { scrollTo(name); setMenuOpen(false) ;}
  return <header className={scenic ? 'site-header site-header--scenic' : 'site-header'}><div className="container header-inner">
    <button className="logo" onClick={() => section('top')} aria-label={copy.nav.home}>
      <img src={`${import.meta.env.BASE_URL}assets/coastal/branding/logo-horizontal-${logoVariant}.svg`}
        width={913} height={147} alt="gkinocean" />
    </button>
    <nav className="main-navigation" aria-label={copy.nav.primary}>
      {links.map(([id, label]) => <button key={id} type="button" aria-current={activeSection === id ? 'true' : undefined} onClick={() => section(id)}>{label}</button>)}
      <LocalLink to="/notes" aria-current={route.startsWith('/notes') ? 'page' : undefined}>{copy.nav.notes}</LocalLink>
    </nav>
    <div className="header-tools">
      <CvLink className="resume-tool" aria-label={copy.nav.resume}><Download size={15} aria-hidden="true" /><span>{copy.nav.resume}</span></CvLink>
      <button className="square-tool language" onClick={() => setLang(lang === 'en' ? 'vi' : 'en')} aria-label={copy.nav.language}>{lang.toUpperCase()}</button>
      <button className="square-tool" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')} aria-label={theme === 'dark' ? copy.nav.light : copy.nav.dark}>{theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}</button>
      <button ref={toggle} className="square-tool nav-toggle" aria-label={menuOpen ? copy.nav.closeMenu : copy.nav.openMenu} aria-expanded={menuOpen} aria-controls="mobile-navigation" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X size={19} /> : <Menu size={19} />}</button>
    </div>
  </div>
    <nav className={menuOpen ? 'mobile-navigation open' : 'mobile-navigation'} id="mobile-navigation" aria-label={copy.nav.mobile} hidden={!menuOpen}>
      {links.map(([id, label]) => <button key={id} aria-current={activeSection === id ? 'true' : undefined} onClick={() => section(id)}>{label}<ArrowUpRight size={17} /></button>)}
      <LocalLink to="/notes" aria-current={route.startsWith('/notes') ? 'page' : undefined} onClick={() => setMenuOpen(false)}>{copy.nav.notes}<ArrowUpRight size={17} /></LocalLink>
      <CvLink onClick={() => { setMenuOpen(false); toggle.current?.focus(); }}>{copy.nav.resume}<Download size={17} /></CvLink>
    </nav>
  </header>;
}
