/**
 * Checks the Phase 1 budgets against the production build:
 * initial JavaScript (gzipped) for each prerendered route, and font weight.
 */
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { gzipSync } from 'node:zlib';

const NEXT = '.next';
const BUDGET = { initialJsKb: 180, fontsKb: 150 };
const routes = ['index', 'colophon', 'resume', 'work/a-craddle'];

function htmlFor(route: string): string {
  const p = join(NEXT, 'server/app', `${route}.html`);
  if (!existsSync(p)) throw new Error(`Missing ${p}; run pnpm build first`);
  return readFileSync(p, 'utf8');
}

let failed = false;
for (const route of routes) {
  const html = htmlFor(route);
  // Legacy polyfills carry noModule; modern browsers never download them.
  const scripts = [...html.matchAll(/<script([^>]*)>/g)]
    .filter((m) => !/nomodule/i.test(m[1]!))
    .map((m) => /src="\/_next\/([^"]+\.js)"/.exec(m[1]!)?.[1])
    .filter((s): s is string => Boolean(s));
  const unique = [...new Set(scripts)];
  const bytes = unique.reduce((n, s) => n + gzipSync(readFileSync(join(NEXT, s))).length, 0);
  const kb = bytes / 1024;
  const ok = kb <= BUDGET.initialJsKb;
  failed ||= !ok;
  console.log(
    `${ok ? 'PASS' : 'FAIL'} initial JS /${route === 'index' ? '' : route}: ${kb.toFixed(1)} KB gz (${unique.length} files, budget ${BUDGET.initialJsKb})`,
  );
}

const mediaDir = join(NEXT, 'static/media');
const fonts = readdirSync(mediaDir).filter((f) => f.endsWith('.woff2'));
const fontKb = fonts.reduce((n, f) => n + statSync(join(mediaDir, f)).size, 0) / 1024;
const fontsOk = fontKb <= BUDGET.fontsKb;
failed ||= !fontsOk;
console.log(
  `${fontsOk ? 'PASS' : 'FAIL'} fonts: ${fontKb.toFixed(1)} KB across ${fonts.length} files (budget ${BUDGET.fontsKb})`,
);

if (failed) process.exit(1);
