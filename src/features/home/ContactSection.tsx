import type { Copy, ScrollToSection } from '../../content';
import { Mail, Github, Linkedin, ArrowUpRight } from 'lucide-react';
import { Eyebrow, ExternalLink } from '../../components/ui/Primitives';
import { profile } from '../../content';

export function Contact({ copy, scrollTo }: { copy: Copy; scrollTo: ScrollToSection;}) {
  const t = copy.contact;
  return <footer className="footer container" id="contact"><Eyebrow>{t.tag}</Eyebrow><h2>{t.line1}<br /><em>{t.line2}</em></h2>
    <div className="social-links"><a href={'mailto:' + profile.email}><Mail size={17} />{t.email}<ArrowUpRight size={14} /></a><ExternalLink to={profile.github}><Github size={17} />GitHub<ArrowUpRight size={14} /></ExternalLink><ExternalLink to={profile.linkedin}><Linkedin size={17} />LinkedIn<ArrowUpRight size={14} /></ExternalLink></div>
    <div className="footer-foot"><span>© {new Date().getFullYear()} {profile.name.toUpperCase()}</span><span>{profile.hometown.toUpperCase().replace(',', ' ·')}</span><button type="button" onClick={() => scrollTo('top')}>{t.back}<ArrowUpRight size={15} /></button></div>
  </footer>;
}
