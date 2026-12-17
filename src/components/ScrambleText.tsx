import { useCallback, useEffect, useRef, useState } from 'react';

const GLYPHS = '01<>[]/#_+$%*=~';

interface ScrambleTextProps {
  text: string;
  durationMs?: number;
  scrambleOnHover?: boolean;
  className?: string;
}

export function ScrambleText({
  text,
  durationMs = 620,
  scrambleOnHover = false,
  className,
}: ScrambleTextProps) {
  const [display, setDisplay] = useState(text);
  const rafRef = useRef<number>(0);

  const runDecode = useCallback(
    (target: string, duration: number) => {
      if (rafRef.current) window.cancelAnimationFrame(rafRef.current);

      const prefersReduced =
        typeof window !== 'undefined' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (prefersReduced) {
        setDisplay(target);
        return;
      }

      const start = performance.now();
      const length = target.length;

      const tick = (now: number) => {
        const progress = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - progress, 3);
        const resolvedCount = Math.floor(eased * length);

        let next = '';
        for (let i = 0; i < length; i++) {
          const ch = target[i];
          if (ch === ' ' || ch === '\n' || i < resolvedCount) {
            next += ch;
          } else {
            const idx = Math.floor((now / 36 + i * 7) % GLYPHS.length);
            next += GLYPHS[idx];
          }
        }

        setDisplay(next);

        if (progress < 1) {
          rafRef.current = window.requestAnimationFrame(tick);
        } else {
          setDisplay(target);
          rafRef.current = 0;
        }
      };

      rafRef.current = window.requestAnimationFrame(tick);
    },
    [],
  );

  useEffect(() => {
    runDecode(text, durationMs);
    return () => {
      if (rafRef.current) window.cancelAnimationFrame(rafRef.current);
    };
  }, [text, durationMs, runDecode]);

  return (
    <span
      className={className}
      onMouseEnter={scrambleOnHover ? () => runDecode(text, 420) : undefined}
    >
      {display}
    </span>
  );
}
