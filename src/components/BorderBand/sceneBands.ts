import type { SceneId } from '@/content/scenes';
import type { BorderBandProps } from './BorderBand';

export interface SceneBands {
  /** Top edge bands run full-bleed above the scene; bottom ones close it. */
  position: 'top' | 'bottom';
  bands: BorderBandProps[];
}

/**
 * Which border frames each scene in Quick View. Every scene carries one, the
 * way a saree border frames its body (Design system › Border bands). The
 * prologue is the loom itself, so it has none.
 */
export const sceneBands: Partial<Record<SceneId, SceneBands>> = {
  hero: {
    position: 'bottom',
    bands: [
      { variant: 'zari', height: 24, ground: 'silk-maroon' },
      { variant: 'motif', motif: 'annapakshi', height: 56, ground: 'silk-maroon' },
      { variant: 'temple', height: 40, accent: 'zari-gold', line: 'silk-maroon' },
    ],
  },
  about: {
    position: 'top',
    bands: [
      {
        variant: 'motif',
        motif: 'lotus',
        height: 40,
        ground: 'ground-muslin-deep',
        line: 'terracotta-line',
      },
    ],
  },
  skills: { position: 'top', bands: [{ variant: 'zari', height: 24, ground: 'ground-kajal' }] },
  flagship: {
    position: 'top',
    bands: [
      { variant: 'motif', motif: 'elephant', height: 48, ground: 'madder-red', line: 'ivory' },
    ],
  },
  work: {
    position: 'top',
    bands: [{ variant: 'zari', height: 32, ground: 'ikat-indigo', line: 'haldi' }],
  },
  experience: {
    position: 'top',
    bands: [{ variant: 'temple', height: 24, accent: 'madder-red', line: 'ground-muslin' }],
  },
  achievements: {
    position: 'top',
    bands: [
      { variant: 'motif', motif: 'maanga', height: 48, ground: 'ground-mughal', line: 'haldi' },
    ],
  },
  education: {
    position: 'top',
    bands: [
      {
        variant: 'motif',
        motif: 'kolam',
        height: 32,
        ground: 'ground-muslin-deep',
        line: 'terracotta-line',
      },
    ],
  },
  lab: { position: 'top', bands: [{ variant: 'zari', height: 24, ground: 'jute', line: 'ink' }] },
  contact: {
    position: 'top',
    bands: [
      {
        variant: 'paithani',
        height: 96,
        ground: 'zari-gold',
        line: 'paithani-green',
        accent: 'paithani-orange',
      },
    ],
  },
};
