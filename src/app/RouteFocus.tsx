import { useEffect } from 'react';

/** Mount inside Suspense so focus waits for the actual page, including lazy routes. */
export function RouteFocus({ onReady }: { onReady: () => void }) {
  useEffect(onReady, [onReady]);
  return null;
}
