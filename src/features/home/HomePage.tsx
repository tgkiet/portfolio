import type { Copy, ScrollToSection } from '../../content';
import { Hero } from './Hero';
import { Work } from './WorkSection';
import { Experience } from './ExperienceSection';
import { Research } from './ResearchSection';
import { About } from './AboutSection';
import { Contact } from './ContactSection';

export default function Home({ copy, scrollTo }: { copy: Copy; scrollTo: ScrollToSection;}) { return <main id="main" tabIndex={-1}><Hero copy={copy} scrollTo={scrollTo} /><Work copy={copy} /><Experience copy={copy} /><Research copy={copy} /><About copy={copy} /><Contact copy={copy} scrollTo={scrollTo} /></main> ;}
