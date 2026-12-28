import type { gsap as Gsap } from 'gsap';
import type { SplitText as SplitTextType } from 'gsap/SplitText';

export interface BuildOptions {
  gsap: typeof Gsap;
  SplitText: typeof SplitTextType;
  portrait: boolean;
  /** The WebGL canvas is drawing behind this scene. */
  canvas: boolean;
}

export interface SceneTimeline {
  /** A paused timeline of total duration 1, driven by scroll. */
  timeline: gsap.core.Timeline;
  /** Progress at which the scene is settled and readable (anchor landings). */
  settle: number;
  /** Undo DOM changes (split text, inline styles). */
  revert?: () => void;
}

export type SceneBuilder = (section: HTMLElement, opts: BuildOptions) => SceneTimeline;
