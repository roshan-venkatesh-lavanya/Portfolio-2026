import { readdirSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import type { MotifGeometry } from '@/src/components/Motif/geometry';
import { jharokha } from '@/src/components/Motif/jharokha.geometry';
import { gridLine, traceBitmap } from '@/src/components/Motif/trace';
import { vineSlots, vineTile } from '@/src/components/Motif/vine.geometry';
import { templeTooth } from '@/src/components/BorderBand/bands';

const dir = 'src/components/Motif';
const modules = readdirSync(dir).filter((f) => f.endsWith('.geometry.ts'));

const isGeo = (v: unknown): v is MotifGeometry =>
  !!v && typeof v === 'object' && 'viewBox' in v && 'strokes' in v;

/** Every absolute coordinate pair in a path (M/L/C/Q/S/T; arcs and H/V skipped). */
function points(d: string): [number, number][] {
  const out: [number, number][] = [];
  for (const m of d.matchAll(/([MLCQST])([^A-Za-z]*)/g)) {
    const n = m[2]!
      .trim()
      .split(/[\s,]+/)
      .filter(Boolean)
      .map(Number);
    for (let i = 0; i + 1 < n.length; i += 2) out.push([n[i]!, n[i + 1]!]);
  }
  return out;
}

describe('motif library', async () => {
  const geos: [string, MotifGeometry][] = [];
  for (const f of modules) {
    const mod = (await import(`@/src/components/Motif/${f}`)) as Record<string, unknown>;
    for (const [name, v] of Object.entries(mod)) if (isGeo(v)) geos.push([`${f}:${name}`, v]);
  }

  it('covers every motif the requirements list', () => {
    const names = geos.map(([n]) => n.split(':')[1]);
    for (const required of [
      'annapakshi',
      'maangaFloral',
      'maangaStriped',
      'maangaDotted',
      'maangaScalloped',
      'maangaLattice',
      'peacockKalamkari',
      'peacockPaithani',
      'lotusBloom',
      'elephant',
      'yazhi',
      'jharokhaPortrait',
      'kolamChain',
    ]) {
      expect(names).toContain(required);
    }
  });

  it.each(geos)('%s is well-formed line art inside its viewBox', (_name, g) => {
    const [x, y, w, h] = g.viewBox.split(/\s+/).map(Number) as number[];
    expect(w).toBeGreaterThan(0);
    expect(h).toBeGreaterThan(0);
    expect(g.strokes.length).toBeGreaterThan(0);
    const slack = 0.02 * Math.max(w!, h!);
    for (const d of [...g.strokes, ...(g.fills ?? [])]) {
      expect(d).not.toMatch(/NaN|undefined/);
      for (const [px, py] of points(d)) {
        expect(px).toBeGreaterThanOrEqual(x! - slack);
        expect(px).toBeLessThanOrEqual(x! + w! + slack);
        // Bézier control points may lean outside; anchors are what matter.
        expect(py).toBeGreaterThanOrEqual(y! - h! * 0.1);
        expect(py).toBeLessThanOrEqual(y! + h! * 1.1);
      }
    }
  });

  it('keeps colour out of the geometry', () => {
    for (const [, g] of geos) expect(JSON.stringify(g)).not.toMatch(/#[0-9a-f]{3,6}\b/i);
  });
});

describe('vine tile', () => {
  it('enters and leaves at the same height so tiles join', () => {
    const stem = vineTile.strokes[0]!;
    const pts = points(stem);
    expect(pts[0]).toEqual([0, 40]);
    expect(pts.at(-1)).toEqual([240, 40]);
  });

  it('leaves room for the lotus and the peacock', () => {
    expect(vineSlots.crest.size).toBeGreaterThan(30);
    expect(vineSlots.trough.size).toBeGreaterThan(30);
  });
});

describe('bitmap tracing', () => {
  it('outlines a single cell as a square', () => {
    const [loop] = traceBitmap(['#'], 2);
    expect(loop).toMatch(/^M[\d. L]+Z$/);
    expect(new Set(loop!.match(/\d+ \d+/g))).toEqual(new Set(['0 0', '2 0', '2 2', '0 2']));
  });

  it('outlines an L shape as one loop with six corners', () => {
    const [loop] = traceBitmap(['#.', '##']);
    expect(loop?.match(/[ML]/g)).toHaveLength(6);
  });

  it('turns diagonals into one-cell steps', () => {
    expect(
      gridLine(
        [
          [0, 0],
          [2, 2],
        ],
        1,
      ),
    ).toBe('M0 0L1 0L1 1L2 1L2 2');
  });
});

describe('jharokha', () => {
  it.each([4 / 5, 16 / 10, 1])('makes a clip path inside 0–1 for ratio %s', (r) => {
    const { clip } = jharokha(r);
    const nums = clip
      .replace(/A[^A-Z]*/g, (a) => ` ${a.trim().split(/\s+/).slice(-2).join(' ')} `)
      .match(/-?\d+(\.\d+)?/g)!
      .map(Number);
    for (const n of nums) {
      expect(n).toBeGreaterThanOrEqual(-0.001);
      expect(n).toBeLessThanOrEqual(1.001);
    }
  });
});

describe('temple teeth', () => {
  it('stay inside their tile', () => {
    const { tooth, strip } = templeTooth(32, 40);
    for (const [x, y] of points(tooth)) {
      expect(x).toBeGreaterThanOrEqual(0);
      expect(x).toBeLessThanOrEqual(32);
      expect(y).toBeGreaterThanOrEqual(0);
      expect(y).toBeLessThanOrEqual(40);
    }
    expect(strip).toBeGreaterThan(0);
  });
});
