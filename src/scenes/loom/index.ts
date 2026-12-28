import type { SceneModule } from '../types';

export const loom: SceneModule = {
  id: 'loom',
  pin: { desktop: 150, mobile: 100 },
  ground: 'ground-kajal',
  tiers: ['high', 'mid'],
  fallbackFrame: {
    landscape: '/fallback/loom-landscape.avif',
    portrait: '/fallback/loom-portrait.avif',
  },
};
