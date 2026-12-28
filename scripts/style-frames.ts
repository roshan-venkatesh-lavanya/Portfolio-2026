/**
 * Screenshots every Phase 2 style frame at desktop (1440×900) and mobile
 * (390×844). Needs a server with the design routes enabled (dev, or a build
 * with SHOW_DESIGN=1).
 *
 *   BASE=http://localhost:3000 OUT=docs/review/phase-2/frames DSF=2 \
 *     node --experimental-strip-types scripts/style-frames.ts
 */
import { mkdirSync } from 'node:fs';
import { chromium } from '@playwright/test';

const base = process.env.BASE ?? 'http://localhost:3000';
const out = process.env.OUT ?? 'docs/review/phase-2/frames';
const dsf = Number(process.env.DSF ?? 2);
const only = process.env.ONLY?.split(',');
const all = [
  'loom',
  'hero',
  'about',
  'skills',
  'flagship',
  'work',
  'experience',
  'achievements',
  'education',
  'lab',
  'contact',
  'finale',
];
const frames = all.filter((f) => !only || only.includes(f));
const sizes = [
  { name: 'desktop', width: 1440, height: 900 },
  { name: 'mobile', width: 390, height: 844 },
];

mkdirSync(out, { recursive: true });
const browser = await chromium.launch(
  process.env.PW_CHROMIUM_PATH ? { executablePath: process.env.PW_CHROMIUM_PATH } : {},
);
for (const s of sizes) {
  const page = await browser.newPage({
    viewport: { width: s.width, height: s.height },
    deviceScaleFactor: dsf,
  });
  for (const f of frames) {
    const i = all.indexOf(f);
    await page.goto(`${base}/design/frames/${f}`, { waitUntil: 'networkidle' });
    await page.evaluate(() => document.fonts.ready);
    const file = `${out}/${String(i).padStart(2, '0')}-${f}-${s.name}.png`;
    await page.screenshot({ path: file });
    console.log(file);
  }
  await page.close();
}
await browser.close();
