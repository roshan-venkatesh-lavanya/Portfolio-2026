/**
 * Pure geometry for the border bands, shared by the React component and the
 * shaders that later reproduce them in WebGL. Units are CSS px.
 */
const f = (n: number) => +n.toFixed(2);

/**
 * One temple tooth: a stepped tower rising from the band's base strip, as
 * woven along a Kanchipuram or Paithani border. Returns a closed polygon
 * for a tile `w` wide and `h` tall, base strip at the bottom.
 */
export function templeTooth(w: number, h: number, levels = 3): { tooth: string; strip: number } {
  const strip = h * 0.3; // solid band height at the base
  const base = h - strip;
  const top = h * 0.06;
  const stepH = (base - top) / (levels + 1.6);
  const inset = (w * 0.34) / levels;
  const pts: [number, number][] = [];
  let x = w * 0.06;
  let y = base;
  pts.push([x, y]);
  for (let i = 0; i < levels; i++) {
    y -= stepH;
    pts.push([x, y]);
    x += inset;
    pts.push([x, y]);
  }
  pts.push([w / 2, top]); // spire
  // Mirror back down the right side.
  const right = pts
    .slice(0, -1)
    .reverse()
    .map(([px, py]) => [w - px, py] as [number, number]);
  const all = [...pts, ...right];
  return { tooth: 'M' + all.map(([px, py]) => `${f(px)} ${f(py)}`).join('L') + 'Z', strip };
}

/** Zari stripe lines: [y as a fraction of height, width in px]. */
export const ZARI_LINES: [number, number][] = [
  [0.1, 1],
  [0.2, 2],
  [0.3, 1],
  [0.7, 1],
  [0.8, 2],
  [0.9, 1],
];

/** Twill ticks for the woven texture between the zari lines, tile 6×6. */
export const TWILL_TILE = 6;
export const TWILL = 'M0 6L6 0M-1.5 1.5L1.5 -1.5M4.5 7.5L7.5 4.5';
