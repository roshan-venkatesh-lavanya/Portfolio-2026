'use client';

import dynamic from 'next/dynamic';
import { useEffect, useState } from 'react';
import { detectTier } from '@/src/canvas/tier';
import { currentMode, isAutoMode, prefersReducedMotion, TIER_KEY } from './mode';
import { motionStore, useMotion, type Tier } from './store';

// The 3D chunk (three, R3F, scenes) loads only in cinema mode, after first paint.
const CanvasRoot = dynamic(() => import('@/src/canvas/CanvasRoot'), { ssr: false });

const PORTRAIT = '(max-width: 767px), (orientation: portrait) and (max-width: 1366px)';
const TOUCH = '(hover: none) and (pointer: coarse)';

let tierPromise: Promise<Tier> | null = null;

/**
 * The cinematic enhancer. The server always renders Quick View; in cinema
 * mode this detects the device tier, starts the scroll engine and mounts the
 * single WebGL canvas. Switching back to Quick View tears everything down and
 * keeps the visitor on the same scene.
 */
export function Cinema() {
  const mode = useMotion((s) => s.mode);
  const tier = useMotion((s) => s.tier);
  const portrait = useMotion((s) => s.portrait);
  const reduced = useMotion((s) => s.reducedMotion);
  const [engineReady, setEngineReady] = useState(false);

  // Initial state and media changes.
  useEffect(() => {
    const mqP = matchMedia(PORTRAIT);
    const mqR = matchMedia('(prefers-reduced-motion: reduce)');
    motionStore.setState({
      mode: currentMode(),
      portrait: mqP.matches,
      reducedMotion: prefersReducedMotion(),
    });
    const onP = () => motionStore.setState({ portrait: mqP.matches });
    const onR = () => motionStore.setState({ reducedMotion: mqR.matches });
    mqP.addEventListener('change', onP);
    mqR.addEventListener('change', onR);
    return () => {
      mqP.removeEventListener('change', onP);
      mqR.removeEventListener('change', onR);
    };
  }, []);

  // Tier detection, once, the first time cinema is wanted.
  useEffect(() => {
    if (mode !== 'cinema' || tier) return;
    tierPromise ??= detectTier();
    void tierPromise.then((t) => {
      const forced = new URLSearchParams(location.search).has('tier');
      motionStore.setState({ tier: t, tierForced: forced });
      if (!forced) {
        try {
          localStorage.setItem(TIER_KEY, t);
        } catch {
          // Storage unavailable: detection simply runs again next visit.
        }
      }
      // The low tier gets Quick View by default; a visitor's explicit choice stands.
      if (t === 'low' && isAutoMode()) {
        document.documentElement.dataset.mode = 'quick';
        motionStore.setState({ mode: 'quick' });
      }
    });
  }, [mode, tier]);

  const canvas = mode === 'cinema' && !!tier && tier !== 'low';

  // Start or stop the scroll engine.
  useEffect(() => {
    if (mode !== 'cinema' || !tier) return;
    let cancelled = false;
    let stop: (() => void) | null = null;
    const anchor = sceneInView();
    const touch = matchMedia(TOUCH).matches;
    const root = document.documentElement;
    if (canvas) root.setAttribute('data-canvas', '');
    void import('./engine').then(async ({ startEngine }) => {
      const engine = await startEngine({ reduced, portrait, touch, canvas });
      if (cancelled) return engine.stop();
      stop = engine.stop;
      if (!location.hash && anchor && window.scrollY > 0) engine.scrollToHash(anchor, true);
      setEngineReady(true);
    });
    return () => {
      cancelled = true;
      const anchorNow = sceneInView();
      stop?.();
      root.removeAttribute('data-canvas');
      setEngineReady(false);
      // Keep the visitor on the same scene when leaving cinema.
      if (anchorNow) document.querySelector(anchorNow)?.scrollIntoView({ block: 'start' });
    };
  }, [mode, tier, portrait, reduced, canvas]);

  return canvas ? <CanvasRoot active={engineReady} reduced={reduced} portrait={portrait} /> : null;
}

function sceneInView(): string | null {
  const mid = window.innerHeight / 2;
  for (const s of document.querySelectorAll<HTMLElement>('main section[data-scene]')) {
    const r = s.getBoundingClientRect();
    if (r.top <= mid && r.bottom > mid) return `#${s.id}`;
  }
  return null;
}
