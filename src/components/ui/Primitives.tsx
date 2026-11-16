import type { AnchorHTMLAttributes, ReactNode } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { routeHref } from '../../app/navigation';

export type RevealProps = { children: ReactNode; className?: string; delay?: number; as?: 'div' | 'article' | 'section'; };
export type LocalLinkProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> & { to: string; children: ReactNode; className?: string; };
const href = routeHref;

function Reveal({ children, className = '', delay = 0, as = 'div' }: RevealProps) {
  const reduce = useReducedMotion(); const Element = as === 'article' ? motion.article : as === 'section' ? motion.section : motion.div;
  return <Element className={className} initial={reduce ? false : { opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.08 }} transition={{ duration: reduce ? 0 : .56, delay: reduce ? 0 : delay, ease: [.22, 1, .36, 1] }}>{children}</Element>;
}

function Eyebrow({ children }: { children: ReactNode;}) { return <div className="eyebrow">{children}</div> ;}

function LocalLink({ to, children, className = '', ...rest }: LocalLinkProps) { return <a href={href(to)} className={className} {...rest}>{children}</a> ;}

function ExternalLink({ to, children, className = '' }: { to: string; children: ReactNode; className?: string;}) { return <a href={to} className={className} target="_blank" rel="noopener noreferrer">{children}</a> ;}

export { Reveal, Eyebrow, LocalLink, ExternalLink };
