import { useLayoutEffect } from 'react';

/** Mount inside Suspense so focus waits for the actual page, including lazy routes. */
export function RouteFocus({ onReady }: { onReady: () => void }) {
  useLayoutEffect(onReady, [onReady]);
  return null;
}
