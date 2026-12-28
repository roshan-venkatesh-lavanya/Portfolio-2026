import type { MotifGeometry } from './geometry.ts';

/**
 * Maanga (mango, paisley) set: one outline, five inner patterns (floral,
 * striped, dotted, scalloped, lattice). Used for the loader, list bullets and
 * the optional cursor. Original design.
 */
const VIEW = '0 0 60 80';
const f = (n: number) => +n.toFixed(1);

/** Base outline: rounded bulb, inward S, tip hooking left. */
const OUTLINE: number[][] = [
  [30, 74],
  [14, 74, 6, 62, 6, 50],
  [6, 36, 18, 30, 26, 28],
  [34, 26, 36, 18, 30, 10],
  [27, 6, 21, 5, 17, 8],
  [32, -1, 53, 12, 54, 36],
  [55, 58, 46, 74, 30, 74],
];

function outline(scale = 1, cx = 30, cy = 52): string {
  const p = (x: number, y: number) => `${f(cx + (x - cx) * scale)} ${f(cy + (y - cy) * scale)}`;
  const [m, ...cs] = OUTLINE;
  return (
    `M${p(m![0]!, m![1]!)}` +
    cs.map((c) => `C${p(c[0]!, c[1]!)} ${p(c[2]!, c[3]!)} ${p(c[4]!, c[5]!)}`).join('') +
    'Z'
  );
}

// Pattern field: the bulb, a circle inside the inner outline.
const CX = 31;
const CY = 52;
const R = 12;

function chord(y: number): string | null {
  const dy = y - CY;
  if (Math.abs(dy) >= R) return null;
  const hw = Math.sqrt(R * R - dy * dy);
  return `M${f(CX - hw)} ${f(y)}H${f(CX + hw)}`;
}

/** A line at 45° clipped to the bulb; k offsets it along the normal. */
function diag(k: number, dir: 1 | -1): string | null {
  // Points on the line: (CX, CY) + t·(1, dir)/√2 + k·(dir, -1)/√2
  if (Math.abs(k) >= R) return null;
  const half = Math.sqrt(R * R - k * k);
  const s = Math.SQRT1_2;
  const ox = CX + k * dir * s;
  const oy = CY - k * s;
  return `M${f(ox - half * s)} ${f(oy - half * s * dir)}L${f(ox + half * s)} ${f(oy + half * s * dir)}`;
}

/** Inner border: follows the bulb but stops short of the hook, so it never crosses the outline. */
const INNER =
  'M31 68C18 68 12 59 12 50C12 39 22 35 29 33C36 31 39 25 37 18C44 22 48 32 48 42C48 57 42 68 31 68Z';
const frame = [outline(), INNER];
const tipCurl = 'M39 23C42 27 43 32 41 37';

const petals = Array.from({ length: 6 }, (_, i) => {
  const a = (i * Math.PI) / 3;
  const tx = CX + Math.cos(a) * 9;
  const ty = CY + Math.sin(a) * 9;
  const l = a - 0.5;
  const r = a + 0.5;
  return `M${f(CX + Math.cos(a) * 3)} ${f(CY + Math.sin(a) * 3)}Q${f(CX + Math.cos(l) * 8)} ${f(CY + Math.sin(l) * 8)} ${f(tx)} ${f(ty)}Q${f(CX + Math.cos(r) * 8)} ${f(CY + Math.sin(r) * 8)} ${f(CX + Math.cos(a) * 3)} ${f(CY + Math.sin(a) * 3)}`;
});

export const maangaFloral: MotifGeometry = {
  viewBox: VIEW,
  strokes: [
    ...frame,
    `M${CX + 3} ${CY}A3 3 0 1 1 ${CX - 3} ${CY}A3 3 0 1 1 ${CX + 3} ${CY}`,
    ...petals,
    // A small leaf rising into the neck.
    'M40 38C38 34 38 30 41 26C44 30 43 34 40 38M40 38L41 27',
  ],
};

export const maangaStriped: MotifGeometry = {
  viewBox: VIEW,
  strokes: [
    ...frame,
    ...[-9, -6, -3, 0, 3, 6, 9].map((d) => chord(CY + d)).filter((d): d is string => !!d),
    'M37 37C40 33 40 29 39 25',
    'M41 39C44 35 44 30 42 26',
  ],
};

const bulbDots: [number, number, number][] = [];
for (let y = -9; y <= 9; y += 4.5) {
  for (let x = -9; x <= 9; x += 4.5) {
    const odd = Math.round((y + 9) / 4.5) % 2 === 1;
    const px = x + (odd ? 2.25 : 0);
    if (px * px + y * y < R * R * 0.85) bulbDots.push([f(CX + px), f(CY + y), 1.1]);
  }
}

export const maangaDotted: MotifGeometry = {
  viewBox: VIEW,
  strokes: [...frame, tipCurl],
  dots: [...bulbDots, [40, 36, 1.1], [41, 30.5, 1.1], [40, 25, 1]],
};

const scallops = (() => {
  const n = 10;
  const parts: string[] = [];
  for (let i = 0; i < n; i++) {
    const a0 = (i / n) * Math.PI * 2;
    const a1 = ((i + 1) / n) * Math.PI * 2;
    const am = (a0 + a1) / 2;
    const r0 = R - 1;
    parts.push(
      `${i === 0 ? 'M' : 'L'}${f(CX + Math.cos(a0) * r0)} ${f(CY + Math.sin(a0) * r0)}Q${f(CX + Math.cos(am) * (r0 - 6))} ${f(CY + Math.sin(am) * (r0 - 6))} ${f(CX + Math.cos(a1) * r0)} ${f(CY + Math.sin(a1) * r0)}`,
    );
  }
  return parts.join('') + 'Z';
})();

export const maangaScalloped: MotifGeometry = {
  viewBox: VIEW,
  strokes: [...frame, scallops, tipCurl],
  dots: [[CX, CY, 1.6]],
};

export const maangaLattice: MotifGeometry = {
  viewBox: VIEW,
  strokes: [
    ...frame,
    ...[-8, -4, 0, 4, 8].flatMap((k) => [diag(k, 1), diag(k, -1)]).filter((d): d is string => !!d),
    tipCurl,
  ],
};

export const maangaSet = [
  maangaFloral,
  maangaStriped,
  maangaDotted,
  maangaScalloped,
  maangaLattice,
] as const;
