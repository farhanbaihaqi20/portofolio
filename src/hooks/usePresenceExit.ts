import { useEffect, useState } from 'react';

/**
 * Delays unmount by `durationMs` so CSS exit animations finish cleanly
 * with zero external animation libraries.
 */
export function usePresenceExit(open: boolean, durationMs = 180) {
  const [rendered, setRendered] = useState(open);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    if (open) {
      setRendered(true);
      setExiting(false);
      return;
    }
    if (!rendered) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setRendered(false);
      setExiting(false);
      return;
    }

    setExiting(true);
    const id = window.setTimeout(() => {
      setRendered(false);
      setExiting(false);
    }, durationMs);
    return () => window.clearTimeout(id);
  }, [open, rendered, durationMs]);

  return { rendered, exiting };
}
