import type { ColorTokenName } from '@/content/types';
import type { SceneId } from '@/content/scenes';
import type { Tier } from '@/src/motion/store';

/**
 * The scene module contract (Motion system › Scene module contract), adapted
 * to React Three Fiber: mount and unmount are the R3F component's lifecycle
 * (meshes, materials and textures are disposed on unmount), and progress
 * reaches the scene through canvasState each frame rather than a callback,
 * so scrolling never re-renders React. The DOM half of each scene is a
 * scroll-scrubbed GSAP timeline in src/motion/scenes/.
 */
export interface SceneModule {
  id: SceneId;
  /** Pinned scroll in vh; 0 = no pin. */
  pin: { desktop: number; mobile: number };
  ground: ColorTokenName;
  tiers: Tier[];
  fallbackFrame: { landscape: string; portrait: string };
}
