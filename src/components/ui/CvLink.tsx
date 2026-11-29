import type { AnchorHTMLAttributes } from 'react';
import { profile } from '../../content';

const filename = profile.cv.slice(1);

export function CvLink(props: Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href' | 'download'>) {
  return <a {...props} href={`${import.meta.env.BASE_URL}${filename}`} download={filename} />;
}
