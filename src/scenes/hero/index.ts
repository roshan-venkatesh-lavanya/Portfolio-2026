import type { SceneModule } from '../types';

export const hero: SceneModule = {
  id: 'hero',
  pin: { desktop: 250, mobile: 150 },
  ground: 'silk-maroon',
  tiers: ['high', 'mid'],
  fallbackFrame: {
    landscape: '/fallback/hero-landscape.avif',
    portrait: '/fallback/hero-portrait.avif',
  },
};
