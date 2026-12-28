import { describe, expect, it } from 'vitest';
import {
  GLYPHS,
  binaryGlyph,
  composeBand,
  floatsPath,
  techBand,
} from '@/src/components/Loom/weave';

describe('loom weave', () => {
  it('every glyph is a 9-row rectangle of # and .', () => {
    for (const [name, g] of Object.entries(GLYPHS)) {
      expect(g, name).toHaveLength(9);
      const w = g[0]!.length;
      for (const row of g) {
        expect(row, name).toMatch(/^[#.]+$/);
        expect(row.length, name).toBe(w);
      }
    }
  });

  it('binaryGlyph weaves the ASCII bits of the word, one column per letter', () => {
    const rows = binaryGlyph('ROSHAN');
    expect(rows).toHaveLength(9);
    const letters = [...'ROSHAN'].map((ch, c) =>
      String.fromCharCode(
        parseInt(
          rows
            .slice(1)
            .map((r) => (r[c * 2] === '#' ? '1' : '0'))
            .join(''),
          2,
        ),
      ),
    );
    expect(letters.join('')).toBe('ROSHAN');
  });

  it('techBand fills exactly the loom width', () => {
    for (const cols of [138, 200]) {
      const band = techBand(cols);
      expect(band).toHaveLength(9);
      for (const row of band) expect(row.length).toBe(cols);
    }
  });

  it('composeBand repeats the sequence across the cloth and crops it evenly', () => {
    const band = composeBand(9, [['#', '#', '#', '#', '#', '#', '#', '#', '#']]);
    // "#..." tiled to 12 columns, 3 extra: one cropped from the left, two from the right.
    expect(band[0]).toBe('...#...#.');
  });

  it('floatsPath draws one rect per gold float', () => {
    const d = floatsPath(['#.#', '...'], 8, 6, 0, 0);
    expect(d.match(/M/g)).toHaveLength(2);
  });
});
