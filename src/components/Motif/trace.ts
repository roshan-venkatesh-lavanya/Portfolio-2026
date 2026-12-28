/**
 * Turns a bitmap (rows of '#' and '.') into stepped outline paths, the way a
 * jacquard loom quantises a drawing into lifted and lowered warp threads.
 * Pure function: used by geometry modules at import time.
 */
type Pt = [number, number];

export function traceBitmap(rows: string[], cell = 1, ox = 0, oy = 0): string[] {
  const h = rows.length;
  const filled = (x: number, y: number) => y >= 0 && y < h && rows[y]?.[x] === '#';
  // Directed boundary edges, clockwise around each filled cell (y grows down).
  const next = new Map<string, Pt[]>();
  const add = (a: Pt, b: Pt) => {
    const k = `${a[0]},${a[1]}`;
    const list = next.get(k) ?? [];
    list.push(b);
    next.set(k, list);
  };
  for (let y = 0; y < h; y++) {
    const w = rows[y]?.length ?? 0;
    for (let x = 0; x < w; x++) {
      if (!filled(x, y)) continue;
      if (!filled(x, y - 1)) add([x, y], [x + 1, y]);
      if (!filled(x + 1, y)) add([x + 1, y], [x + 1, y + 1]);
      if (!filled(x, y + 1)) add([x + 1, y + 1], [x, y + 1]);
      if (!filled(x - 1, y)) add([x, y + 1], [x, y]);
    }
  }
  const loops: Pt[][] = [];
  for (const [startKey, outs] of next) {
    while (outs.length) {
      const [sx, sy] = startKey.split(',').map(Number) as Pt;
      const loop: Pt[] = [[sx, sy]];
      let cur = outs.pop()!;
      while (!(cur[0] === sx && cur[1] === sy)) {
        loop.push(cur);
        const o = next.get(`${cur[0]},${cur[1]}`);
        if (!o?.length) break;
        cur = o.pop()!;
      }
      loops.push(simplify(loop));
    }
  }
  const f = (n: number) => +n.toFixed(1);
  return loops.map(
    (l) => 'M' + l.map(([x, y]) => `${f(ox + x * cell)} ${f(oy + y * cell)}`).join('L') + 'Z',
  );
}

/** Drops points that sit on a straight run. */
function simplify(loop: Pt[]): Pt[] {
  const out: Pt[] = [];
  const n = loop.length;
  for (let i = 0; i < n; i++) {
    const a = loop[(i - 1 + n) % n]!;
    const b = loop[i]!;
    const c = loop[(i + 1) % n]!;
    const collinear = (b[0] - a[0]) * (c[1] - b[1]) - (b[1] - a[1]) * (c[0] - b[0]) === 0;
    if (!collinear) out.push(b);
  }
  return out;
}

/**
 * A polyline through grid points, scaled. Diagonal segments become one-cell
 * staircases, so curves read smooth when small and woven when large.
 */
export function gridLine(pts: Pt[], cell = 1, ox = 0, oy = 0): string {
  const out: Pt[] = [];
  pts.forEach((p, i) => {
    const prev = pts[i - 1];
    if (prev) {
      const dx = p[0] - prev[0];
      const dy = p[1] - prev[1];
      if (dx && dy) {
        const steps = Math.max(Math.abs(dx), Math.abs(dy));
        const sx = dx / steps;
        const sy = dy / steps;
        let [x, y] = prev;
        for (let k = 0; k < steps; k++) {
          // Horizontal first, then vertical: a regular woven step.
          x += sx;
          out.push([x, y]);
          y += sy;
          out.push([x, y]);
        }
        return;
      }
    }
    out.push(p);
  });
  const f = (n: number) => +n.toFixed(1);
  return 'M' + out.map(([x, y]) => `${f(ox + x * cell)} ${f(oy + y * cell)}`).join('L');
}
