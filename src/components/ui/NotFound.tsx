import { ArrowLeft } from 'lucide-react';
import type { Copy } from '../../content';
import { LocalLink } from './Primitives';

export function NotFound({ copy }: { copy: Copy }) {
  return <main id="main" tabIndex={-1} className="container not-found">
    <h1>404</h1>
    <p>{copy.notFound}</p>
    <LocalLink to="/" className="case-source"><ArrowLeft size={18} aria-hidden="true" />{copy.nav.home}</LocalLink>
  </main>;
}
