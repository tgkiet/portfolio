import { lazy, Suspense, useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import type { MouseEvent } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Header } from '../components/layout/Header';
import { Intro } from '../components/layout/Intro';
import { NotFound } from '../components/ui/NotFound';
import { RouteErrorBoundary } from '../components/ui/RouteErrorBoundary';
import HomePage from '../features/home/HomePage';
import { ui, profile, projects, jobs, notes, isProjectId, isJobId, isNoteId } from '../content';
import type { HomeSection } from '../content';
import { focusHomepage, focusSection, getPreference, homeEntryPolicy, savePreference } from './navigation';
import { useHashRoute } from './useHashRoute';
import { usePreferences } from './usePreferences';
import { RouteFocus } from './RouteFocus';

// Split secondary pages into separate JS chunks. Home stays immediately available.
const ProjectPage = lazy(() => import('../features/projects/ProjectPage'));
const ExperiencePage = lazy(() => import('../features/experience/ExperiencePage'));
const NotesPages = lazy(() => import('../features/notes/NotesPages').then(mod => ({ default: mod.NotesPage })));
const NotePage = lazy(() => import('../features/notes/NotesPages').then(mod => ({ default: mod.NotePage })));
const openingKey = 'portfolio-opening-v1';

export default function App() {
  const { lang, setLang, theme, setTheme } = usePreferences();
  const entry = useHashRoute();
  const { route } = entry;
  const copy = ui[lang];
  const reduce = useReducedMotion();
  const pendingSection = useRef<HomeSection | null>(null);
  const [introSeen, setIntroSeen] = useState(() => getPreference('portfolio-intro', '', true) === 'seen');
  const openingConsumed = useRef(getPreference(openingKey, '', true) === 'seen');
  const readyEntry = useRef<string | null>(null);
  const homePolicy = homeEntryPolicy(Boolean(pendingSection.current), entry.restoredY, introSeen);
  const consumeOpening = useCallback(() => {
    if (openingConsumed.current) return;
    openingConsumed.current = true;
    savePreference(openingKey, 'seen', true);
  }, []);
  const markIntroSeen = useCallback(() => {
    if (introSeen) return;
    setIntroSeen(true);
    savePreference('portfolio-intro', 'seen', true);
  }, [introSeen]);
  const enterHomepage = useCallback(() => {
    focusHomepage(window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    markIntroSeen();
  }, [markIntroSeen]);

  // Place the shell before paint, including while AnimatePresence waits for an exit.
  useLayoutEffect(() => {
    if (route !== '/') pendingSection.current = null;
    if (readyEntry.current !== entry.key && route === '/' && homePolicy !== 'cover') {
      document.querySelector('.site-header')?.scrollIntoView({ behavior: 'instant', block: 'start' });
    }
  }, [entry.key]); // Entry policy is evaluated once, not when preferences or scroll position change.

  useEffect(() => {
    if (route !== '/' || introSeen) return;
    const content = document.querySelector('.application-content');
    if (!content) return;
    const observer = new IntersectionObserver(entries => {
      if (entries.some(item => item.isIntersecting && item.intersectionRect.height > 0)) {
        markIntroSeen();
        observer.disconnect();
      }
    }, { threshold: .001 });
    observer.observe(content);
    return () => observer.disconnect();
  }, [route, introSeen, markIntroSeen]);

  const scrollToSection = useCallback((id: HomeSection) => {
    if (route !== '/') {
      pendingSection.current = id;
      window.location.hash = '#/';
    } else {
      if (id === 'top') enterHomepage();
      else focusSection(id, Boolean(reduce));
    }
  }, [route, reduce, enterHomepage]);

  const pageReady = useCallback(() => {
    if (readyEntry.current === entry.key) return;
    readyEntry.current = entry.key;
    const section = pendingSection.current;
    if (route === '/' && section) {
      pendingSection.current = null;
      scrollToSection(section);
      return;
    }
    if (homeEntryPolicy(false, entry.restoredY, false) === 'restore') {
      window.scrollTo({ top: entry.restoredY, behavior: 'instant' });
      return;
    }
    if (route === '/') {
      if (introSeen) {
        if (entry.initial) document.querySelector('.site-header')?.scrollIntoView({ behavior: 'instant', block: 'start' });
        else focusHomepage(true);
      } else window.scrollTo({ top: 0, behavior: 'instant' });
      return;
    }
    const heading = document.querySelector<HTMLElement>('main h1');
    heading?.setAttribute('tabindex', '-1');
    heading?.focus({ preventScroll: true });
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [entry, route, scrollToSection, introSeen]);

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
    <a className="skip-link" href="#main" onClick={(event: MouseEvent<HTMLAnchorElement>) => { event.preventDefault(); if (route === '/') enterHomepage(); else document.getElementById('main')?.focus(); }}>{copy.nav.skip}</a>
    {route === '/' && <Intro
      copy={copy}
      eagerArtwork={homePolicy === 'cover' || (homePolicy === 'restore' && entry.restoredY! < window.innerHeight)}
      playOpening={homePolicy === 'cover' && !openingConsumed.current}
      enteredHomepage={introSeen}
      onOpeningConsumed={consumeOpening}
      onExplore={enterHomepage}
    />}
    <div className="application-content">
    <Header copy={copy} lang={lang} theme={theme} setLang={setLang} setTheme={setTheme} route={route} scrollTo={scrollToSection} />
    <AnimatePresence mode="wait" initial={false}>
      <motion.div key={route} className="page-transition" initial={reduce ? false : { opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={reduce ? undefined : { opacity: 0, y: -6 }} transition={{ duration: reduce ? 0 : .22, ease: [.2, .75, .25, 1] }}>
        <RouteErrorBoundary key={route} language={lang} onReady={pageReady}><Suspense fallback={<main className="container route-loading" role="status" aria-live="polite">{lang === 'vi' ? 'Đang mở nội dung…' : 'Opening content…'}</main>}>{page}<RouteFocus onReady={pageReady} /></Suspense></RouteErrorBoundary>
      </motion.div>
    </AnimatePresence>
    </div>
  </>;
}
