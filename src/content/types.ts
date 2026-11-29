/** The same shape is edited in both languages. No runtime API or CMS. */
export type Language = 'en' | 'vi';
export type Theme = 'dark' | 'light';
export type Localized<T> = Record<Language, T>;
export type HomeSection = 'top' | 'portfolio' | 'work' | 'experience' | 'research' | 'about' | 'contact';
export type ScrollToSection = (section: HomeSection) => void;
