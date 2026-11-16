import type { Copy, ScrollToSection } from '../../content';
import { Mail, Github, Linkedin, ArrowUp } from 'lucide-react';
import { Eyebrow, ExternalLink } from '../../components/ui/Primitives';
import { profile } from '../../content';

export function Contact({ copy, scrollTo }: { copy: Copy; scrollTo: ScrollToSection;}) {
  const t = copy.contact;
  return <footer className="footer container" id="contact"><Eyebrow>{t.tag}</Eyebrow><h2>{t.line1}<br /><em>{t.line2}</em></h2>
    <div className="social-links"><a href={'mailto:' + profile.email}><Mail size={17} />{t.email}</a><ExternalLink to={profile.github}><Github size={17} />GitHub</ExternalLink><ExternalLink to={profile.linkedin}><Linkedin size={17} />LinkedIn</ExternalLink></div>
    <div className="footer-foot"><span>© {new Date().getFullYear()} {profile.name.toUpperCase()}</span><span>{profile.hometown.toUpperCase().replace(',', ' ·')}</span><button type="button" onClick={() => scrollTo('top')}>{t.back}<ArrowUp size={15} aria-hidden="true" /></button></div>
  </footer>;
}
