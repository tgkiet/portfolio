import { useEffect, useState } from 'react';
import { getPreference, savePreference } from './navigation';
import type { Language, Theme } from '../content/types';

/** Keep persistence in one place; components only receive values and callbacks. */
export function usePreferences() {
  const [lang, setLang] = useState<Language>(() => getPreference('portfolio-lang', 'en') === 'vi' ? 'vi' : 'en');
  const [theme, setTheme] = useState<Theme>(() => getPreference('portfolio-theme', 'dark') === 'light' ? 'light' : 'dark');
  useEffect(() => { document.documentElement.lang = lang; savePreference('portfolio-lang', lang); }, [lang]);
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    savePreference('portfolio-theme', theme);
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'dark' ? '#142a35' : '#f3f1e9');
  }, [theme]);
  return { lang, setLang, theme, setTheme };
}
