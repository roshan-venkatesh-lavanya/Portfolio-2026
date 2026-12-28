/**
 * Captures review screenshots at the two sizes the review gates require.
 * Usage: node --experimental-strip-types scripts/screenshots.ts <outDir> [baseUrl] [paths...]
 */
import { mkdirSync } from 'node:fs';
import { chromium } from '@playwright/test';

const [outDir = 'docs/review', base = 'http://localhost:3100', ...rest] = process.argv.slice(2);
const paths = rest.length ? rest : ['/'];
const sizes = [
  { name: 'desktop', width: 1440, height: 900, mobile: false },
  { name: 'mobile', width: 390, height: 844, mobile: true },
];

mkdirSync(outDir, { recursive: true });
const browser = await chromium.launch(
  process.env.PW_CHROMIUM_PATH ? { executablePath: process.env.PW_CHROMIUM_PATH } : {},
);
for (const size of sizes) {
  const ctx = await browser.newContext({
    viewport: { width: size.width, height: size.height },
    deviceScaleFactor: 2,
    isMobile: size.mobile,
    hasTouch: size.mobile,
    javaScriptEnabled: process.env.NO_JS ? false : true,
  });
  const page = await ctx.newPage();
  for (const p of paths) {
    await page.goto(base + p, { waitUntil: 'networkidle' });
    await page.evaluate(() => document.fonts.ready);
    const slug = p === '/' ? 'home' : p.replace(/^\//, '').replace(/[^a-z0-9]+/gi, '-');
    await page.screenshot({ path: `${outDir}/${slug}-${size.name}-viewport.png` });
    if (process.env.FULL) {
      await page.screenshot({ path: `${outDir}/${slug}-${size.name}-full.png`, fullPage: true });
    }
  }
  await ctx.close();
}
await browser.close();
console.log(`Saved screenshots to ${outDir}`);
