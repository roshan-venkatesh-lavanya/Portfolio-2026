import type { MotifGeometry } from './geometry.ts';

/**
 * Jharokha: a cusped (multifoil) arch window, generated for any aspect ratio
 * so project media and the portrait are framed without distortion.
 * Returns the outline art and a matching clip path in 0–1 units for
 * clipPathUnits="objectBoundingBox". Original design.
 */
const f = (n: number) => +n.toFixed(2);

type P = [number, number];

function cubic(p0: P, p1: P, p2: P, p3: P, t: number): P {
  const u = 1 - t;
  const a = u * u * u;
  const b = 3 * u * u * t;
  const c = 3 * u * t * t;
  const d = t * t * t;
  return [
    a * p0[0] + b * p1[0] + c * p2[0] + d * p3[0],
    a * p0[1] + b * p1[1] + c * p2[1] + d * p3[1],
  ];
}

/** Half-arch curve from the left spring point up to the apex. */
function halfArch(x0: number, x1: number, spring: number, rise: number) {
  const mid = (x0 + x1) / 2;
  const w = mid - x0;
  return {
    p0: [x0, spring] as P,
    p1: [x0, spring - rise * 0.62] as P,
    p2: [mid - w * 0.42, spring - rise * 0.95] as P,
    p3: [mid, spring - rise] as P,
  };
}

/** Opening path: straight jambs, cusped arch of `lobes` per side. */
function opening(
  x0: number,
  x1: number,
  top: number,
  bottom: number,
  rise: number,
  lobes: number,
): string {
  const spring = top + rise;
  const { p0, p1, p2, p3 } = halfArch(x0, x1, spring, rise);
  const left: P[] = Array.from({ length: lobes + 1 }, (_, i) => cubic(p0, p1, p2, p3, i / lobes));
  const right: P[] = left.map(([x, y]) => [x0 + x1 - x, y] as P).reverse();
  let d = `M${f(x0)} ${f(bottom)}L${f(x0)} ${f(spring)}`;
  const lobe = (a: P, b: P) => {
    const r = Math.hypot(b[0] - a[0], b[1] - a[1]) * 0.8;
    // sweep 1 bulges the lobe outward (away from the opening): cusps point inward.
    return `A${f(r)} ${f(r)} 0 0 1 ${f(b[0])} ${f(b[1])}`;
  };
  for (let i = 1; i < left.length; i++) d += lobe(left[i - 1]!, left[i]!);
  for (let i = 1; i < right.length; i++) d += lobe(right[i - 1]!, right[i]!);
  return d + `L${f(x1)} ${f(bottom)}Z`;
}

function smoothArch(x0: number, x1: number, top: number, bottom: number, rise: number): string {
  const spring = top + rise;
  const { p1, p2, p3 } = halfArch(x0, x1, spring, rise);
  const m = (x: number) => x0 + x1 - x;
  return (
    `M${f(x0)} ${f(bottom)}L${f(x0)} ${f(spring)}` +
    `C${f(p1[0])} ${f(p1[1])} ${f(p2[0])} ${f(p2[1])} ${f(p3[0])} ${f(p3[1])}` +
    `C${f(m(p2[0]))} ${f(p2[1])} ${f(m(p1[0]))} ${f(p1[1])} ${f(x1)} ${f(spring)}` +
    `L${f(x1)} ${f(bottom)}`
  );
}

export interface JharokhaShape {
  geometry: MotifGeometry;
  /** Clip path for the media, in 0–1 bounding-box units. */
  clip: string;
}

/**
 * @param ratio width / height of the framed media box.
 * The art is drawn in a 1000-unit-wide space; the frame sits around the box
 * with a margin, so the media box is the inner opening.
 */
export function jharokha(ratio: number, lobes = 5): JharokhaShape {
  const W = 1000;
  const H = W / ratio;
  // Arch rise: tall for portraits, shallower for landscape media.
  const rise = Math.min(W * 0.5, H * 0.32);
  const m = 34; // frame margin in art units
  const vb = `${-m} ${-m - 40} ${W + 2 * m} ${H + 2 * m + 40}`;
  const inner = opening(0, W, 0, H, rise, lobes);
  const outer = smoothArch(-m * 0.7, W + m * 0.7, -m * 0.9, H + m * 0.7, rise + m * 0.2);
  // Finial (kalash) above the apex, and impost blocks at the springing.
  const ax = W / 2;
  const ay = -m * 0.9;
  const finial = `M${ax} ${f(ay)}L${ax} ${f(ay - 14)}M${ax - 9} ${f(ay - 20)}A9 9 0 1 1 ${ax + 9} ${f(ay - 20)}A9 9 0 1 1 ${ax - 9} ${f(ay - 20)}M${ax} ${f(ay - 29)}L${ax} ${f(ay - 38)}`;
  const s = rise;
  const imposts = `M${-m * 0.7} ${f(s)}H${f(m * 0.4)}M${f(W - m * 0.4)} ${f(s)}H${f(W + m * 0.7)}`;
  const sill = `M${-m * 0.7 - 10} ${f(H + m * 0.7)}H${f(W + m * 0.7 + 10)}`;

  return {
    geometry: { viewBox: vb, strokes: [outer, inner, imposts, sill, finial] },
    clip: normalise(inner, W, H),
  };
}

/** Rescales absolute M/L/A/Z path data to 0–1 units. */
function normalise(d: string, W: number, H: number): string {
  return d.replace(/([MLA])([^MLAZ]*)/g, (_, cmd: string, args: string) => {
    const n = args
      .trim()
      .split(/[\s,]+/)
      .map(Number);
    if (cmd === 'A') {
      const [rx, ry, rot, large, sweep, x, y] = n as [
        number,
        number,
        number,
        number,
        number,
        number,
        number,
      ];
      return `A${f4(rx / W)} ${f4(ry / H)} ${rot} ${large} ${sweep} ${f4(x / W)} ${f4(y / H)}`;
    }
    return `${cmd}${f4(n[0]! / W)} ${f4(n[1]! / H)}`;
  });
}
const f4 = (n: number) => +n.toFixed(4);

/** Preview defaults: the portrait (4:5) and project media (16:10). */
export const jharokhaPortrait: MotifGeometry = jharokha(4 / 5).geometry;
export const jharokhaMedia: MotifGeometry = jharokha(16 / 10).geometry;
