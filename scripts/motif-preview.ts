/**
 * Renders one or more motif geometry modules to a PNG contact sheet, without
 * a dev server. Each module must export `geometry` (or several named
 * MotifGeometry exports).
 *
 * Usage:
 *   node --experimental-strip-types scripts/motif-preview.ts out.png src/components/Motif/peacock.geometry.ts [...more]
 */
import { writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { chromium } from '@playwright/test';

type Geo = {
  viewBox: string;
  strokes: string[];
  fills?: string[];
  dots?: [number, number, number][];
};

const [out = 'motif-preview.png', ...mods] = process.argv.slice(2);
if (!mods.length) throw new Error('Pass at least one geometry module');

const isGeo = (v: unknown): v is Geo =>
  !!v && typeof v === 'object' && 'viewBox' in v && 'strokes' in v;

const entries: [string, Geo][] = [];
for (const m of mods) {
  const mod = (await import(pathToFileURL(resolve(m)).href)) as Record<string, unknown>;
  for (const [name, v] of Object.entries(mod)) if (isGeo(v)) entries.push([name, v]);
}

const svg = (g: Geo, size: number, stroke: number) => {
  const [, , w, h] = g.viewBox.split(/\s+/).map(Number) as number[];
  return `<svg viewBox="${g.viewBox}" width="${size}" height="${(size * h!) / w!}" fill="none" stroke="currentColor" stroke-width="${stroke}" stroke-linecap="round" stroke-linejoin="round" style="overflow:visible">
  ${(g.fills ?? []).map((d) => `<path d="${d}" fill="currentColor" stroke="none" opacity="0.18"/>`).join('')}
  ${g.strokes.map((d) => `<path d="${d}" vector-effect="non-scaling-stroke"/>`).join('')}
  ${(g.dots ?? []).map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="currentColor" stroke="none"/>`).join('')}
</svg>`;
};

const rows = entries
  .map(
    ([name, g]) => `<section><h2>${name}</h2><div class="row">
  <div class="light">${svg(g, 360, 1.5)}</div>
  <div class="dark">${svg(g, 360, 1.5)}</div>
  <div class="light small">${svg(g, 96, 1.5)}${svg(g, 48, 1.25)}${svg(g, 24, 1.25)}</div>
</div></section>`,
  )
  .join('');

const html = `<!doctype html><html><head><style>
body{margin:0;padding:24px;background:#E6D5B0;font:14px/1.4 monospace;color:#2A1E17}
h2{margin:16px 0 8px;font-size:14px}
.row{display:flex;gap:16px;align-items:center}
.light,.dark{padding:24px;display:flex;gap:16px;align-items:center}
.light{background:#F2E6CC;color:#B85A40}.dark{background:#16110F;color:#C9A227}
</style></head><body>${rows}</body></html>`;

const browser = await chromium.launch(
  process.env.PW_CHROMIUM_PATH ? { executablePath: process.env.PW_CHROMIUM_PATH } : {},
);
const page = await browser.newPage({
  viewport: { width: 1200, height: 800 },
  deviceScaleFactor: 1,
});
await page.setContent(html);
await page.screenshot({ path: out, fullPage: true });
await browser.close();
writeFileSync(out + '.html', html);
console.log(`Wrote ${out} with ${entries.length} motif(s)`);
