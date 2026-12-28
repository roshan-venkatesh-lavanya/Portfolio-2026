'use client';

import { useFrame, useThree } from '@react-three/fiber';
import { useEffect, useMemo } from 'react';
import { Color, MathUtils, type PerspectiveCamera, Vector3 } from 'three';
import { colors } from '@/src/styles/tokens';
import { sceneRange } from '@/src/motion/store';
import heroCamera from '@/src/scenes/hero/camera.json';
import loomCamera from '@/src/scenes/loom/camera.json';
import { cameraPath, type CameraKeys } from './cameraPath';
import { canvasState } from './state';

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const smooth = (a: number, b: number, v: number) => {
  const t = clamp01((v - a) / (b - a));
  return t * t * (3 - 2 * t);
};

/**
 * Maps scroll to the canvas each frame: scene progress (damped to match the
 * DOM timeline's scrub), cross-fades between the loom close-up and the saree,
 * the camera path, and the ground colour. Runs before the scenes' own frames.
 */
export function Stage({
  portrait,
  reduced,
  touch,
}: {
  portrait: boolean;
  reduced: boolean;
  touch: boolean;
}) {
  const camera = useThree((s) => s.camera) as PerspectiveCamera;
  const scene = useThree((s) => s.scene);
  const invalidate = useThree((s) => s.invalidate);

  // Reduced motion renders on demand: re-render only when scrolling may change the frame.
  useEffect(() => {
    if (!reduced) return;
    const onScroll = () => invalidate();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [reduced, invalidate]);
  const paths = useMemo(() => {
    const key = portrait ? 'portrait' : 'desktop';
    return {
      loom: cameraPath(loomCamera[key] as CameraKeys),
      hero: cameraPath(heroCamera[key] as CameraKeys),
    };
  }, [portrait]);
  const tmp = useMemo(
    () => ({
      pos: new Vector3(),
      look: new Vector3(),
      kajal: new Color(colors.groundKajal),
      muslin: new Color(colors.groundMuslin),
      bg: new Color(colors.groundKajal),
    }),
    [],
  );

  useFrame((_, dt) => {
    const s = canvasState;
    s.reduced = reduced;
    const loom = sceneRange.loom;
    const hero = sceneRange.hero;
    const y = window.scrollY;
    if (reduced || !loom || !hero) {
      // Reduced motion (no pins): one settled frame of the saree behind the hero.
      const el = document.getElementById('hero');
      const r = el?.getBoundingClientRect();
      const inView = !!r && r.top < innerHeight && r.bottom > 0;
      s.loomP = 0;
      s.approach = 1;
      s.heroP = 0.7;
      s.loomIn = 0;
      // A 200 ms cross-fade, then the frame holds still.
      const target = inView ? 1 : 0;
      s.heroIn = MathUtils.damp(s.heroIn, target, 20, Math.min(dt, 0.05));
      if (Math.abs(s.heroIn - target) > 0.01) invalidate();
      else s.heroIn = target;
    } else {
      const rawLoom = clamp01((y - loom.start) / Math.max(1, loom.end - loom.start));
      const rawApproach = clamp01((y - loom.end) / Math.max(1, hero.start - loom.end));
      const rawHero = clamp01((y - hero.start) / Math.max(1, hero.end - hero.start));
      // scrub: 1 on desktop (about a second to catch up); touch follows directly.
      const lambda = touch ? 30 : 4;
      s.loomP = MathUtils.damp(s.loomP, rawLoom, lambda, dt);
      s.approach = MathUtils.damp(s.approach, rawApproach, lambda, dt);
      s.heroP = MathUtils.damp(s.heroP, rawHero, lambda, dt);
      s.loomIn = smooth(0.66, 0.78, s.loomP) * (1 - smooth(0.15, 0.5, s.approach));
      s.heroIn = Math.max(smooth(0.3, 0.75, s.approach), s.heroP > 0.001 ? 1 : 0);
    }

    const useLoom = !reduced && s.approach < 0.5;
    const path = useLoom ? paths.loom : paths.hero;
    path.sample(useLoom ? clamp01((s.loomP - 0.66) / 0.34) : s.heroP, tmp.pos, tmp.look);
    camera.position.copy(tmp.pos);
    camera.lookAt(tmp.look);
    if (camera.fov !== path.fov) {
      camera.fov = path.fov;
      camera.updateProjectionMatrix();
    }
    tmp.bg.copy(tmp.kajal).lerp(tmp.muslin, smooth(0.86, 1.0, s.heroP));
    scene.background = tmp.bg;
  });
  return null;
}
