/**
 * Checks the performance budgets against the production build: initial
 * JavaScript (gzipped) for each prerendered route, the lazily loaded 3D chunk
 * (three, R3F and the scenes), and font weight.
 */
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { gzipSync } from 'node:zlib';

const NEXT = '.next';
const BUDGET = { initialJsKb: 180, threeDKb: 250, fontsKb: 150 };
const routes = ['index', 'colophon', 'resume', 'work/a-craddle'];

function htmlFor(route: string): string {
  const p = join(NEXT, 'server/app', `${route}.html`);
  if (!existsSync(p)) throw new Error(`Missing ${p}; run pnpm build first`);
  return readFileSync(p, 'utf8');
}

let failed = false;
const initial = new Set<string>();
for (const route of routes) {
  const html = htmlFor(route);
  // Legacy polyfills carry noModule; modern browsers never download them.
  const scripts = [...html.matchAll(/<script([^>]*)>/g)]
    .filter((m) => !/nomodule/i.test(m[1]!))
    .map((m) => /src="\/_next\/([^"]+\.js)"/.exec(m[1]!)?.[1])
    .filter((s): s is string => Boolean(s));
  const unique = [...new Set(scripts)];
  for (const u of unique) initial.add(u);
  const bytes = unique.reduce((n, s) => n + gzipSync(readFileSync(join(NEXT, s))).length, 0);
  const kb = bytes / 1024;
  const ok = kb <= BUDGET.initialJsKb;
  failed ||= !ok;
  console.log(
    `${ok ? 'PASS' : 'FAIL'} initial JS /${route === 'index' ? '' : route}: ${kb.toFixed(1)} KB gz (${unique.length} files, budget ${BUDGET.initialJsKb})`,
  );
}

// The 3D chunk: lazily loaded chunks that carry three.js or React Three Fiber.
// The motion chunk (gsap, Lenis) is lazy too, and reported for information.
const chunkDir = join(NEXT, 'static/chunks');
const lazy = readdirSync(chunkDir, { recursive: true })
  .map(String)
  .filter((f) => f.endsWith('.js') && !initial.has(`static/chunks/${f}`));
const gz = (f: string) => gzipSync(readFileSync(join(chunkDir, f))).length / 1024;
const read = (f: string) => readFileSync(join(chunkDir, f), 'utf8');
const threeD = lazy.filter((f) =>
  /WebGLRenderer|ShaderMaterial|useFrame|PerformanceMonitor/.test(read(f)),
);
const motion = lazy.filter(
  (f) => !threeD.includes(f) && /ScrollTrigger|lenis|SplitText/i.test(read(f)),
);
const threeDKb = threeD.reduce((n, f) => n + gz(f), 0);
const threeOk = threeDKb <= BUDGET.threeDKb;
failed ||= !threeOk;
console.log(
  `${threeOk ? 'PASS' : 'FAIL'} 3D chunk: ${threeDKb.toFixed(1)} KB gz (${threeD.length} files, budget ${BUDGET.threeDKb}, after first paint)`,
);
console.log(
  `INFO motion chunk (gsap, ScrollTrigger, SplitText, Lenis): ${motion.reduce((n, f) => n + gz(f), 0).toFixed(1)} KB gz, cinema only`,
);

const mediaDir = join(NEXT, 'static/media');
const fonts = readdirSync(mediaDir).filter((f) => f.endsWith('.woff2'));
const fontKb = fonts.reduce((n, f) => n + statSync(join(mediaDir, f)).size, 0) / 1024;
const fontsOk = fontKb <= BUDGET.fontsKb;
failed ||= !fontsOk;
console.log(
  `${fontsOk ? 'PASS' : 'FAIL'} fonts: ${fontKb.toFixed(1)} KB across ${fonts.length} files (budget ${BUDGET.fontsKb})`,
);

if (failed) process.exit(1);
