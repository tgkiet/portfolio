import { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react';
import type { MouseEvent } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Header } from '../components/layout/Header';
import { Intro } from '../components/layout/Intro';
import { NotFound } from '../components/ui/NotFound';
import { RouteErrorBoundary } from '../components/ui/RouteErrorBoundary';
import HomePage from '../features/home/HomePage';
import { ui, profile } from '../content';
import type { HomeSection } from '../content';
import { getPreference, getRoute, savePreference } from './navigation';
import { useHashRoute } from './useHashRoute';
import { usePreferences } from './usePreferences';

// Split secondary pages into separate JS chunks. Home stays immediately available.
const ProjectPage = lazy(() => import('../features/projects/ProjectPage'));
const ExperiencePage = lazy(() => import('../features/experience/ExperiencePage'));
const NotesPages = lazy(() => import('../features/notes/NotesPages').then(mod => ({ default: mod.NotesPage })));
const NotePage = lazy(() => import('../features/notes/NotesPages').then(mod => ({ default: mod.NotePage })));

export default function App() {
  const { lang, setLang, theme, setTheme } = usePreferences();
  const route = useHashRoute();
  const copy = ui[lang];
  const reduce = useReducedMotion();
  const pendingSection = useRef<HomeSection | null>(null);
  const [intro, setIntro] = useState(() => getRoute() === '/' && getPreference('portfolio-intro', '', true) !== 'seen');
  const finishIntro = useCallback(() => { setIntro(false); savePreference('portfolio-intro', 'seen', true); }, []);

  const scrollToSection = useCallback((id: HomeSection) => {
    if (route !== '/') {
      pendingSection.current = id;
      window.location.hash = '#/';
    } else {
      document.getElementById(id)?.scrollIntoView({ behavior: reduce ? 'instant' : 'smooth', block: 'start' });
    }
  }, [route, reduce]);

  useEffect(() => {
    const section = pendingSection.current;
    if (route === '/' && section) {
      pendingSection.current = null;
      const timer = window.setTimeout(() => document.getElementById(section)?.scrollIntoView({ behavior: reduce ? 'instant' : 'smooth', block: 'start' }), reduce ? 0 : 260);
      return () => window.clearTimeout(timer);
    }
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [route, reduce]);

  useEffect(() => {
    const kind = route.startsWith('/notes') ? 'Engineering Notes' : route.startsWith('/projects/') ? 'Case Study' : route.startsWith('/experience/') ? 'Experience' : 'Portfolio';
    document.title = `${kind} | ${profile.name}`;
  }, [route]);

  const segments = route.split('/').filter(Boolean);
  let page;
  if (route === '/') page = <HomePage copy={copy} scrollTo={scrollToSection} />;
  else if (segments.length === 2 && segments[0] === 'projects') page = <ProjectPage id={segments[1]} lang={lang} copy={copy} />;
  else if (segments.length === 2 && segments[0] === 'experience') page = <ExperiencePage id={segments[1]} lang={lang} copy={copy} />;
  else if (route === '/notes') page = <NotesPages lang={lang} copy={copy} />;
  else if (segments.length === 2 && segments[0] === 'notes') page = <NotePage id={segments[1]} lang={lang} copy={copy} />;
  else page = <NotFound copy={copy} />;

  return <>
    <a className="skip-link" href="#main" onClick={(event: MouseEvent<HTMLAnchorElement>) => { event.preventDefault(); document.getElementById('main')?.focus(); }}>Skip to content</a>
    <Header copy={copy} lang={lang} theme={theme} setLang={setLang} setTheme={setTheme} route={route} scrollTo={scrollToSection} />
    <AnimatePresence mode="wait" initial={false}>
      <motion.div key={route} className="page-transition" initial={reduce ? false : { opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={reduce ? undefined : { opacity: 0, y: -6 }} transition={{ duration: reduce ? 0 : .22, ease: [.2, .75, .25, 1] }}>
        <RouteErrorBoundary key={route} language={lang}><Suspense fallback={<main className="container route-loading" role="status" aria-live="polite">{lang === 'vi' ? 'Đang mở nội dung…' : 'Opening content…'}</main>}>{page}</Suspense></RouteErrorBoundary>
      </motion.div>
    </AnimatePresence>
    {intro && <Intro copy={copy} onDone={finishIntro} />}
  </>;
}
