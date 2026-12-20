import { useCallback, useLayoutEffect, useRef, useState, type CSSProperties } from 'react';

interface IndicatorRect {
  x: number;
  width: number;
  ready: boolean;
}

/**
 * Tracks the active child button inside a segmented control and positions
 * a raised surface thumb using exact `offsetLeft` / `offsetWidth` values.
 * Zero scaleX distortion, crisp 1px borders, re-measures on font load & resize.
 */
export function useSlidingIndicator<T extends HTMLElement = HTMLDivElement>(activeKey: string) {
  const containerRef = useRef<T>(null);
  const [rect, setRect] = useState<IndicatorRect>({ x: 0, width: 0, ready: false });

  const measure = useCallback(() => {
    const container = containerRef.current;
    if (!container) return;
    const active = container.querySelector<HTMLElement>('[aria-pressed="true"], .is-active');
    if (!active) {
      setRect((prev) => (prev.ready ? { x: 0, width: 0, ready: false } : prev));
      return;
    }
    const x = active.offsetLeft;
    const width = active.offsetWidth;
    setRect((prev) =>
      prev.x === x && prev.width === width && prev.ready === width > 0
        ? prev
        : { x, width, ready: width > 0 },
    );
  }, []);

  useLayoutEffect(() => {
    measure();
    const container = containerRef.current;
    if (!container) return;

    const rafId = window.requestAnimationFrame(measure);
    let ro: ResizeObserver | null = null;

    if (typeof ResizeObserver !== 'undefined') {
      ro = new ResizeObserver(measure);
      ro.observe(container);
      const active = container.querySelector<HTMLElement>('[aria-pressed="true"], .is-active');
      if (active) ro.observe(active);
    }

    let cancelled = false;
    if (document.fonts?.ready) {
      document.fonts.ready.then(() => {
        if (!cancelled) measure();
      });
    }

    window.addEventListener('resize', measure, { passive: true });
    return () => {
      cancelled = true;
      window.cancelAnimationFrame(rafId);
      ro?.disconnect();
      window.removeEventListener('resize', measure);
    };
  }, [activeKey, measure]);

  const indicatorStyle: CSSProperties = rect.ready
    ? {
        opacity: 1,
        width: `${rect.width}px`,
        transform: `translate3d(${rect.x}px, 0, 0)`,
      }
    : {
        opacity: 0,
        width: '0px',
        transform: `translate3d(${rect.x}px, 0, 0)`,
      };

  return { containerRef, indicatorStyle, isReady: rect.ready };
}
