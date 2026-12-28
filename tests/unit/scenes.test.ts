import { existsSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { scenes } from '@/content/scenes';
import { hero } from '@/src/scenes/hero';
import { loom } from '@/src/scenes/loom';
import heroCamera from '@/src/scenes/hero/camera.json';
import loomCamera from '@/src/scenes/loom/camera.json';

describe('scene modules', () => {
  for (const mod of [loom, hero]) {
    it(`${mod.id} matches the scene table and ships its fallback frames`, () => {
      const meta = scenes.find((s) => s.id === mod.id);
      expect(meta?.pin).toEqual(mod.pin);
      expect(meta?.ground).toBe(mod.ground);
      expect(existsSync(`public${mod.fallbackFrame.landscape}`)).toBe(true);
      expect(existsSync(`public${mod.fallbackFrame.portrait}`)).toBe(true);
    });
  }

  it('total pinned length stays within the budget (1,600vh desktop, 650vh mobile)', () => {
    const desktop = scenes.reduce((n, s) => n + s.pin.desktop, 0);
    const mobile = scenes.reduce((n, s) => n + s.pin.mobile, 0);
    expect(desktop).toBeLessThanOrEqual(1600);
    expect(mobile).toBeLessThanOrEqual(650);
  });

  it('camera paths have matching keys that run from 0 to 1', () => {
    for (const cam of [heroCamera, loomCamera]) {
      for (const k of [cam.desktop, cam.portrait]) {
        expect(k.t[0]).toBe(0);
        expect(k.t.at(-1)).toBe(1);
        expect(k.pos).toHaveLength(k.t.length);
        expect(k.look).toHaveLength(k.t.length);
        expect([...k.t].sort((a, b) => a - b)).toEqual(k.t);
      }
    }
  });
});
