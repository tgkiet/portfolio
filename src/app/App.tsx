import { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react';
import type { MouseEvent } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Header } from '../components/layout/Header';
import { Intro } from '../components/layout/Intro';
import { NotFound } from '../components/ui/NotFound';
import { RouteErrorBoundary } from '../components/ui/RouteErrorBoundary';
import HomePage from '../features/home/HomePage';
import { ui, profile, projects, jobs, notes, isProjectId, isJobId, isNoteId } from '../content';
import type { HomeSection } from '../content';
import { focusSection, getPreference, getRoute, savePreference } from './navigation';
import { useHashRoute } from './useHashRoute';
import { usePreferences } from './usePreferences';
import { RouteFocus } from './RouteFocus';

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
  const firstPage = useRef(true);
  const introSeen = useRef(getPreference('portfolio-intro', '', true) === 'seen');
  const [intro, setIntro] = useState(() => getRoute() === '/' && !introSeen.current);
  useEffect(() => {
    if (route !== '/') { setIntro(false); return; }
    if (!introSeen.current) {
      introSeen.current = true;
      savePreference('portfolio-intro', 'seen', true);
      setIntro(true);
    }
  }, [route]);
  const finishIntro = useCallback(() => {
    setIntro(false);
    savePreference('portfolio-intro', 'seen', true);
    requestAnimationFrame(() => {
      const heading = document.querySelector<HTMLElement>('main h1');
      heading?.setAttribute('tabindex', '-1');
      heading?.focus({ preventScroll: true });
    });
  }, []);

  const scrollToSection = useCallback((id: HomeSection) => {
    if (route !== '/') {
      pendingSection.current = id;
      window.location.hash = '#/';
    } else {
      focusSection(id, Boolean(reduce));
    }
  }, [route, reduce]);

  const pageReady = useCallback(() => {
    if (intro) return;
    const section = pendingSection.current;
    if (firstPage.current) {
      firstPage.current = false;
      if (route === '/' && !section) return;
    }
    if (route === '/' && section) {
      pendingSection.current = null;
      scrollToSection(section);
      return;
    }
    const heading = document.querySelector<HTMLElement>('main h1');
    heading?.setAttribute('tabindex', '-1');
    heading?.focus({ preventScroll: true });
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [route, intro, scrollToSection]);

  useEffect(() => {
    const segments = route.split('/').filter(Boolean);
    const [section, id] = segments;
    let title = route === '/' ? 'Portfolio' : route === '/notes' ? ui[lang].notes.title : '404';
    if (segments.length === 2) {
      if (section === 'projects' && isProjectId(id)) title = projects[id][lang].title;
      else if (section === 'experience' && isJobId(id)) title = `${ui[lang].nav.experience} · ${jobs[id].company} · ${jobs[id][lang].role}`;
      else if (section === 'notes' && isNoteId(id)) title = notes[id][lang].title;
    }
    document.title = route === '/' ? `${profile.name} | Data Engineer` : `${title} | ${profile.name}`;
  }, [route, lang]);

  const segments = route.split('/').filter(Boolean);
  let page;
  if (route === '/') page = <HomePage copy={copy} scrollTo={scrollToSection} />;
  else if (segments.length === 2 && segments[0] === 'projects') page = <ProjectPage id={segments[1]} lang={lang} copy={copy} scrollTo={scrollToSection} />;
  else if (segments.length === 2 && segments[0] === 'experience') page = <ExperiencePage id={segments[1]} lang={lang} copy={copy} scrollTo={scrollToSection} />;
  else if (route === '/notes') page = <NotesPages lang={lang} copy={copy} />;
  else if (segments.length === 2 && segments[0] === 'notes') page = <NotePage id={segments[1]} lang={lang} copy={copy} />;
  else page = <NotFound copy={copy} />;

  return <>
    <a className="skip-link" href="#main" onClick={(event: MouseEvent<HTMLAnchorElement>) => { event.preventDefault(); document.getElementById('main')?.focus(); }}>{copy.nav.skip}</a>
    <Header copy={copy} lang={lang} theme={theme} setLang={setLang} setTheme={setTheme} route={route} scrollTo={scrollToSection} />
    <AnimatePresence mode="wait" initial={false}>
      <motion.div key={route} className="page-transition" initial={reduce ? false : { opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={reduce ? undefined : { opacity: 0, y: -6 }} transition={{ duration: reduce ? 0 : .22, ease: [.2, .75, .25, 1] }}>
        <RouteErrorBoundary key={route} language={lang}><Suspense fallback={<main className="container route-loading" role="status" aria-live="polite">{lang === 'vi' ? 'Đang mở nội dung…' : 'Opening content…'}</main>}>{page}<RouteFocus onReady={pageReady} /></Suspense></RouteErrorBoundary>
      </motion.div>
    </AnimatePresence>
    {intro && <Intro copy={copy} onDone={finishIntro} />}
  </>;
}
