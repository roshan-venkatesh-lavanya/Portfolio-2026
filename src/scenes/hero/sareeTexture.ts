import { annapakshi } from '@/src/components/Motif/annapakshi.geometry';
import { lotusTop } from '@/src/components/Motif/lotus.geometry';
import type { MotifGeometry } from '@/src/components/Motif/geometry';
import { templeTooth, ZARI_LINES } from '@/src/components/BorderBand/bands';

/** The saree plane is SAREE_W × SAREE_H world units; the border runs along the bottom. */
export const SAREE_W = 16;
export const SAREE_H = 9;
/** Border band height, in world units, from the bottom edge. */
export const BORDER_H = 1.5;

/**
 * Paints the zari mask for the Kanchipuram plane: white where gold thread
 * floats on the surface, black for silk. One channel (red); the shader turns
 * it into twisted metallic thread or shot silk. Drawn from the site's own
 * motif geometry: lotus butis on the body, a large Annapakshi butta, and a
 * border of zari stripes, an Annapakshi row and temple teeth.
 */
export function paintSareeMask(pxPerUnit: number, { butta = true } = {}): HTMLCanvasElement {
  const W = Math.round(SAREE_W * pxPerUnit);
  const H = Math.round(SAREE_H * pxPerUnit);
  const c = document.createElement('canvas');
  c.width = W;
  c.height = H;
  const ctx = c.getContext('2d');
  if (!ctx) return c;
  const u = pxPerUnit;
  ctx.fillStyle = '#000';
  ctx.fillRect(0, 0, W, H);
  ctx.strokeStyle = '#fff';
  ctx.fillStyle = '#fff';
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  let drawTo: CanvasRenderingContext2D = ctx;
  const motif = (g: MotifGeometry, x: number, y: number, size: number, line: number, fill = 0) => {
    const ctx = drawTo;
    const [, , vw] = g.viewBox.split(/\s+/).map(Number) as [number, number, number, number];
    const s = size / vw;
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(s, s);
    ctx.lineWidth = line / s;
    if (fill > 0) {
      const alpha = ctx.globalAlpha;
      ctx.globalAlpha = alpha * fill;
      for (const d of g.fills ?? []) ctx.fill(new Path2D(d));
      const outline = g.strokes[0];
      if (outline) ctx.fill(new Path2D(outline), 'evenodd');
      ctx.globalAlpha = alpha;
    }
    for (const d of g.strokes) ctx.stroke(new Path2D(d));
    for (const [cx, cy, r] of g.dots ?? []) {
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  };

  // Body: a half-drop grid of small lotus butis.
  const bodyBottom = H - BORDER_H * u;
  // Body butis are woven at 60% strength (antique gold), so the name reads over
  // them. They are drawn on their own layer and composited once, because their
  // overlapping strokes would otherwise add up to full strength.
  const layer = document.createElement('canvas');
  layer.width = W;
  layer.height = H;
  const lctx = layer.getContext('2d');
  if (lctx) {
    const main = ctx;
    const step = 0.9 * u;
    const buti = 0.2 * u;
    lctx.strokeStyle = '#fff';
    lctx.fillStyle = '#fff';
    lctx.lineCap = 'round';
    lctx.lineJoin = 'round';
    drawTo = lctx;
    for (let row = 0, y = step * 0.4; y < bodyBottom - buti; row++, y += step) {
      for (let x = row % 2 ? step / 2 : 0; x < W; x += step) {
        motif(lotusTop, x - buti / 2, y - buti / 2, buti, Math.max(1, 0.02 * u), 0.35);
      }
    }
    drawTo = main;
    main.globalAlpha = 0.6;
    main.drawImage(layer, 0, 0);
    main.globalAlpha = 1;
  }

  // A large Annapakshi butta on the right, clear of the name on the left.
  // Portrait screens leave it out: the text fills their width.
  if (butta) {
    ctx.fillStyle = '#000';
    const bSize = 2.5 * u;
    const bx = (SAREE_W / 2 + 3.3) * u;
    const by = bodyBottom - bSize - 0.35 * u;
    ctx.fillRect(bx - 0.25 * u, by - 0.25 * u, bSize + 0.5 * u, bSize + 0.5 * u);
    ctx.fillStyle = '#fff';
    motif(annapakshi, bx, by, bSize, 0.06 * u, 0.28);
  }

  // Border: zari stripes, an Annapakshi row, temple teeth.
  const top = bodyBottom;
  const zH = 0.3 * u;
  for (const [offset, weight] of ZARI_LINES) {
    ctx.fillRect(0, top + offset * zH, W, Math.max(1, (weight / 24) * zH * 1.5));
  }
  // Zari tissue between the stripes, woven half gold.
  ctx.globalAlpha = 0.45;
  ctx.fillRect(0, top + 0.36 * zH, W, 0.28 * zH);
  ctx.globalAlpha = 1;
  const rowTop = top + zH + 0.08 * u;
  const rowH = 0.5 * u;
  for (let x = 0.1 * u; x < W; x += rowH * 1.25) {
    motif(annapakshi, x, rowTop, rowH, 0.03 * u, 0.85);
  }
  ctx.fillRect(0, rowTop + rowH + 0.06 * u, W, 0.05 * u);
  const tH = BORDER_H * u - (rowTop + rowH + 0.14 * u - top);
  const tW = tH * 0.8;
  const tooth = templeTooth(tW, tH);
  const toothPath = new Path2D(tooth.tooth);
  for (let x = 0; x < W; x += tW) {
    ctx.save();
    ctx.translate(x, H - tH);
    ctx.fill(toothPath);
    ctx.restore();
  }
  ctx.fillRect(0, H - tooth.strip, W, tooth.strip);
  return c;
}
