import { useLayoutEffect, useRef, useState } from 'react';
import { getPreference, getRoute, savePreference } from './navigation';

type Entry = { key: string; route: string; restoredY?: number; initial?: boolean };
const newKey = () => crypto.randomUUID();

export function useHashRoute(): Entry {
  const positions = useRef(new Map<string, number>());
  const [entry, setEntry] = useState<Entry>(() => {
    try { positions.current = new Map(JSON.parse(getPreference('portfolio-scroll', '[]', true))); }
    catch { /* Invalid or blocked storage leaves restoration in memory. */ }
    const route = getRoute();
    const saved = history.state?.portfolioEntry;
    const navigation = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming | undefined;
    const restore = navigation?.type === 'reload' || navigation?.type === 'back_forward';
    return { key: saved?.key ?? newKey(), route, initial: true,
      restoredY: restore && saved?.route === route ? positions.current.get(saved.key) ?? saved.y : undefined };
  });
  const current = useRef(entry);

  useLayoutEffect(() => {
    const previousRestoration = history.scrollRestoration;
    // Lazy routes can mount after native restoration; restore once their content is ready.
    history.scrollRestoration = 'manual';
    history.replaceState({ ...history.state, portfolioEntry: { key: current.current.key, route: current.current.route } }, '');
    positions.current.set(current.current.key, window.scrollY);
    const remember = () => { positions.current.set(current.current.key, window.scrollY); };
    const persist = () => {
      remember();
      // Reload snapshots history before pagehide; session storage carries the final position.
      savePreference('portfolio-scroll', JSON.stringify([...positions.current]), true);
    };
    const onChange = () => {
      const route = getRoute();
      const saved = history.state?.portfolioEntry;
      const key = saved?.key ?? newKey();
      if (key === current.current.key) return;
      const next = { key, route, restoredY: positions.current.get(key) ?? (saved?.route === route ? saved.y : undefined) };
      current.current = next;
      history.replaceState({ ...history.state, portfolioEntry: { key, route } }, '');
      setEntry(next);
    };
    window.addEventListener('scroll', remember, { passive: true });
    window.addEventListener('pagehide', persist);
    window.addEventListener('popstate', onChange);
    window.addEventListener('hashchange', onChange);
    return () => {
      history.scrollRestoration = previousRestoration;
      window.removeEventListener('scroll', remember);
      window.removeEventListener('pagehide', persist);
      window.removeEventListener('popstate', onChange);
      window.removeEventListener('hashchange', onChange);
    };
  }, []);
  return entry;
}
