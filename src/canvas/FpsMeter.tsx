'use client';

import { useEffect, useRef } from 'react';
import { useMotion } from '@/src/motion/store';

/**
 * Add ?fps to the URL to see frames per second, device pixel ratio and tier,
 * for checking the frame-rate budget on real phones. Decorative and hidden
 * from assistive tech.
 */
export function FpsMeter({ dpr }: { dpr: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const tier = useMotion((s) => s.tier);
  useEffect(() => {
    let frames = 0;
    let last = performance.now();
    let id = 0;
    let worst = Infinity;
    const tick = (now: number) => {
      frames++;
      if (now - last >= 1000) {
        const fps = Math.round((frames * 1000) / (now - last));
        worst = Math.min(worst, fps);
        if (ref.current)
          ref.current.textContent = `${fps} fps (low ${worst}) · DPR ${dpr} · ${tier}`;
        frames = 0;
        last = now;
      }
      id = requestAnimationFrame(tick);
    };
    id = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(id);
  }, [dpr, tier]);
  return (
    <div
      ref={ref}
      aria-hidden="true"
      style={{
        position: 'fixed',
        insetInlineStart: 8,
        insetBlockStart: 'calc(var(--nav-h) + 8px)',
        zIndex: 999,
        padding: '4px 8px',
        font: '12px/1.4 var(--font-mono)',
        color: 'var(--ivory)',
        background: 'rgb(22 17 15 / 80%)',
        pointerEvents: 'none',
      }}
    />
  );
}
