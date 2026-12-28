import { createStore } from 'zustand/vanilla';
import { useStore } from 'zustand';
import type { SceneId } from '@/content/scenes';
import type { ViewMode } from './mode';

export type Tier = 'high' | 'mid' | 'low';

export interface MotionState {
  mode: ViewMode;
  /** null until detection finishes. */
  tier: Tier | null;
  /** The tier was forced with ?tier=; the performance monitor will not lower it. */
  tierForced: boolean;
  reducedMotion: boolean;
  /** Portrait or narrow screens use the mobile pins and camera paths. */
  portrait: boolean;
  /** The scene nearest the viewport centre. */
  active: SceneId | null;
  setMode: (mode: ViewMode) => void;
}

export const motionStore = createStore<MotionState>()((set) => ({
  mode: 'quick',
  tier: null,
  tierForced: false,
  reducedMotion: false,
  portrait: false,
  active: null,
  setMode: (mode) => set({ mode }),
}));

export const useMotion = <T>(selector: (s: MotionState) => T) => useStore(motionStore, selector);

/**
 * Per-scene scroll progress, 0..1. A plain mutable object, written by
 * ScrollTrigger and read in useFrame, so scrolling never re-renders React.
 */
export const sceneProgress: Record<string, number> = {};

/** How far each scene is in view, -1 (below) .. 0 (pinned or on screen) .. 1 (above). */
export const sceneVisibility: Record<string, number> = {};

/** Pinned scroll range of each scene in px (ScrollTrigger start and end), for the canvas. */
export const sceneRange: Record<string, { start: number; end: number }> = {};
