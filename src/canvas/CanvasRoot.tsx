'use client';

import { PerformanceMonitor } from '@react-three/drei';
import { Canvas } from '@react-three/fiber';
import { useEffect, useState } from 'react';
import { motionStore, sceneRange, useMotion } from '@/src/motion/store';
import { HeroScene } from '@/src/scenes/hero/Scene';
import { LoomScene } from '@/src/scenes/loom/Scene';
import { FpsMeter } from './FpsMeter';
import { Stage } from './Stage';
import styles from './CanvasRoot.module.css';

/**
 * The single, persistent WebGL canvas (Rendering architecture). Fixed behind
 * the DOM and hidden from assistive tech. It renders only while a canvas
 * scene is on screen and the tab is visible; under reduced motion it renders
 * on demand, so the shaders hold one static frame.
 */
export default function CanvasRoot({
  active,
  reduced,
  portrait,
}: {
  active: boolean;
  reduced: boolean;
  portrait: boolean;
}) {
  const tier = useMotion((s) => s.tier);
  const high = tier === 'high';
  const maxDpr = high ? 2 : 1.5;
  const [dpr, setDpr] = useState(
    Math.min(maxDpr, typeof window === 'undefined' ? 1 : devicePixelRatio),
  );
  const [onScreen, setOnScreen] = useState(true);
  const touch =
    typeof window !== 'undefined' && matchMedia('(hover: none) and (pointer: coarse)').matches;

  // Run only while the loom or hero is on screen and the tab is visible.
  useEffect(() => {
    let frame = 0;
    const check = () => {
      frame = 0;
      const hero = document.getElementById('hero');
      const r = hero?.getBoundingClientRect();
      const end = sceneRange.hero?.end;
      const past = end !== undefined ? window.scrollY > end + innerHeight : !!r && r.bottom < 0;
      setOnScreen(!document.hidden && !past);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(check);
    };
    check();
    window.addEventListener('scroll', onScroll, { passive: true });
    document.addEventListener('visibilitychange', check);
    return () => {
      window.removeEventListener('scroll', onScroll);
      document.removeEventListener('visibilitychange', check);
      cancelAnimationFrame(frame);
    };
  }, []);

  const running = active && onScreen;
  const showFps = typeof window !== 'undefined' && new URLSearchParams(location.search).has('fps');
  return (
    <>
      {showFps ? <FpsMeter dpr={dpr} /> : null}
      <div
        className={styles.root}
        aria-hidden="true"
        data-canvas-root
        data-running={running || undefined}
      >
        <Canvas
          dpr={dpr}
          flat
          frameloop={running ? (reduced ? 'demand' : 'always') : 'never'}
          gl={{ antialias: high, alpha: false, powerPreference: 'high-performance' }}
          camera={{ fov: 35, near: 0.1, far: 100, position: [0, 0, 10] }}
        >
          <PerformanceMonitor
            bounds={() => (touch ? [40, 58] : [50, 60])}
            flipflops={3}
            onDecline={() => setDpr((d) => Math.max(1, +(d - 0.25).toFixed(2)))}
            onFallback={() => {
              // Still too slow at DPR 1: drop one tier (mid → low shows the fallback frames).
              const { tier: t, tierForced } = motionStore.getState();
              if (tierForced) return;
              motionStore.setState({ tier: t === 'high' ? 'mid' : 'low' });
            }}
          />
          <Stage portrait={portrait} reduced={reduced} touch={touch} />
          <LoomScene />
          <HeroScene portrait={portrait} detail={high ? 'high' : 'mid'} />
        </Canvas>
      </div>
    </>
  );
}
