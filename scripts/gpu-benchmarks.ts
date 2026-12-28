/**
 * Copies detect-gpu's benchmark tables into public/ so tier detection never
 * calls a CDN (no third-party requests). Runs before dev and build.
 */
import { cpSync, existsSync, rmSync } from 'node:fs';
import { join } from 'node:path';

const src = join('node_modules', 'detect-gpu', 'dist', 'benchmarks');
const out = join('public', 'gpu-benchmarks');
if (!existsSync(src)) throw new Error(`Missing ${src}; run pnpm install`);
rmSync(out, { recursive: true, force: true });
cpSync(src, out, { recursive: true });
console.log(`Copied GPU benchmarks to ${out}`);
