import type { MotifGeometry } from './geometry.ts';

/**
 * Kolam: a single continuous line looped around a grid of dots (pulli), as
 * drawn in rice flour on South Indian thresholds. Both forms are one closed
 * stroke, so they draw on as a single gesture. Computed, original.
 */
const f = (n: number) => +n.toFixed(1);

/** Separator: five dots in a row, enclosed by two crossing waves and end loops. */
function chain(n: number, gap: number, amp: number) {
  const y = amp + 3;
  const xs = Array.from({ length: n }, (_, i) => gap / 2 + i * gap);
  const cross = (i: number) => xs[0]! + gap / 2 + i * gap; // crossing points between dots
  const k = gap / 4;
  const out: string[] = [];
  const first = cross(0);
  const last = cross(n - 2);
  out.push(`M${first} ${y}`);
  // Wave one, left to right: below, above, below...
  for (let i = 0; i < n - 2; i++) {
    const a = cross(i);
    const b = cross(i + 1);
    const dy = i % 2 === 0 ? amp * 1.33 : -amp * 1.33;
    out.push(`C${f(a + k)} ${f(y + dy)} ${f(b - k)} ${f(y + dy)} ${b} ${y}`);
  }
  // Right end loop, leaving in the direction wave one arrived.
  const endDir = (n - 3) % 2 === 0 ? 1 : -1; // wave one arrived from below (1) or above (-1)
  const rx = xs[n - 1]! + gap / 2 - 2;
  out.push(
    `C${f(last + k)} ${f(y - endDir * amp * 1.33)} ${f(rx)} ${f(y - endDir * amp * 1.1)} ${f(rx)} ${y}`,
    `C${f(rx)} ${f(y + endDir * amp * 1.1)} ${f(last + k)} ${f(y + endDir * amp * 1.33)} ${last} ${y}`,
  );
  // Wave two, right to left, opposite phase.
  for (let i = n - 2; i > 0; i--) {
    const a = cross(i);
    const b = cross(i - 1);
    const dy = (i - 1) % 2 === 0 ? -amp * 1.33 : amp * 1.33;
    out.push(`C${f(a - k)} ${f(y + dy)} ${f(b + k)} ${f(y + dy)} ${b} ${y}`);
  }
  // Left end loop.
  const lx = xs[0]! - gap / 2 + 2;
  out.push(
    `C${f(first - k)} ${f(y + amp * 1.33)} ${f(lx)} ${f(y + amp * 1.1)} ${f(lx)} ${y}`,
    `C${f(lx)} ${f(y - amp * 1.1)} ${f(first - k)} ${f(y - amp * 1.33)} ${first} ${y}Z`,
  );
  return {
    viewBox: `0 0 ${n * gap} ${2 * y}`,
    strokes: [out.join('')],
    dots: xs.map((x) => [x, y, 1.6] as [number, number, number]),
  };
}

export const kolamChain: MotifGeometry = chain(5, 24, 9);

/** Knot: four dots in a square, one line looping round each through the centre. */
function knot(): MotifGeometry {
  const c = 24;
  // Template petal pointing along +x; leaves at −45° and returns heading −135°.
  const tpl: [number, number][] = [
    [9, -9],
    [23, -12],
    [23, 0],
    [23, 12],
    [9, 9],
    [0, 0],
  ];
  let d = `M${c} ${c}`;
  [45, -45, -135, 135].forEach((deg) => {
    const r = (deg * Math.PI) / 180;
    const p = tpl.map(([x, y]) => [
      f(c + x * Math.cos(r) - y * Math.sin(r)),
      f(c + x * Math.sin(r) + y * Math.cos(r)),
    ]);
    d += `C${p[0]!.join(' ')} ${p[1]!.join(' ')} ${p[2]!.join(' ')}C${p[3]!.join(' ')} ${p[4]!.join(' ')} ${p[5]!.join(' ')}`;
  });
  const o = 8;
  return {
    viewBox: '0 0 48 48',
    strokes: [d + 'Z'],
    dots: [
      [c + o, c + o, 1.3],
      [c + o, c - o, 1.3],
      [c - o, c - o, 1.3],
      [c - o, c + o, 1.3],
    ],
  };
}

export const kolamKnot: MotifGeometry = knot();
