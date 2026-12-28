/**
 * Renders each canvas scene's fallback frames (Scene module contract:
 * fallbackFrame) from the live shaders, landscape and portrait, as AVIF in
 * public/fallback/. Needs a running server: BASE=http://localhost:3000.
 *
 *   node --experimental-strip-types scripts/fallback-frames.ts
 */
import { createRequire } from 'node:module';
import { mkdirSync } from 'node:fs';
import { chromium } from '@playwright/test';

const BASE = process.env.BASE ?? 'http://localhost:3000';
// sharp ships with Next.js for image optimisation; borrow it rather than add a dependency.
const sharp = createRequire(createRequire(import.meta.url).resolve('next/package.json'))(
  'sharp',
) as (input: Buffer) => {
  avif: (o: { quality: number; effort: number }) => { toFile: (path: string) => Promise<unknown> };
};

const shots = [
  // The loom close-up near the end of the weave; the hero at its settled state.
  { scene: 'loom', at: (vh: number, portrait: boolean) => 0.92 * (portrait ? 1 : 1.5) * vh },
  { scene: 'hero', hash: '#hero' },
] as const;
const sizes = [
  { name: 'landscape', width: 1600, height: 900, portrait: false },
  { name: 'portrait', width: 720, height: 1560, portrait: true },
];

mkdirSync('public/fallback', { recursive: true });
const browser = await chromium.launch({
  executablePath: process.env.PW_CHROMIUM_PATH,
  args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'],
});
for (const size of sizes) {
  for (const shot of shots) {
    const page = await browser.newPage({ viewport: { width: size.width, height: size.height } });
    const hash = 'hash' in shot ? shot.hash : '';
    await page.goto(`${BASE}/?view=cinema&tier=high${hash}`, { waitUntil: 'networkidle' });
    await page.waitForSelector('[data-canvas-root] canvas');
    await page.waitForTimeout(2500);
    if ('at' in shot) {
      await page.evaluate((y) => window.scrollTo(0, y), shot.at(size.height, size.portrait));
    }
    await page.waitForTimeout(3500);
    // Only the canvas: hide the DOM layer above it.
    await page.addStyleTag({
      content:
        'main, header, [data-progress-thread], nextjs-portal { visibility: hidden !important; }',
    });
    await page.waitForTimeout(300);
    const png = await page.screenshot();
    const out = `public/fallback/${shot.scene}-${size.name}.avif`;
    await sharp(png).avif({ quality: 50, effort: 6 }).toFile(out);
    console.log(out);
    await page.close();
  }
}
await browser.close();
