/** Hash routing supports GitHub Pages without a rewrite server. */
export function getRoute(): string {
  try {
    const hash = decodeURIComponent(window.location.hash);
    return hash.startsWith('#/') ? hash.slice(1) : '/';
  } catch { return '/'; }
}
export function routeHref(route: string): string { return `#${route}`; }
export function getPreference(key: string, fallback: string, session = false): string {
  try { return (session ? sessionStorage : localStorage).getItem(key) ?? fallback; }
  catch { return fallback; }
}
export function savePreference(key: string, value: string, session = false): void {
  try { (session ? sessionStorage : localStorage).setItem(key, value); }
  catch { /* Storage may be disabled. The current session still works. */ }
}
