/**
 * Generates src/styles/tokens.ts from src/styles/tokens.css so shaders and
 * scripts read the same values as CSS. Run with `pnpm tokens`.
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { parseTokens, renderTokensModule } from '../src/lib/tokens-parse.ts';

const cssPath = new URL('../src/styles/tokens.css', import.meta.url);
const outPath = new URL('../src/styles/tokens.ts', import.meta.url);

const tokens = parseTokens(readFileSync(cssPath, 'utf8'));
writeFileSync(outPath, renderTokensModule(tokens));
console.log(`Wrote ${Object.keys(tokens).length} tokens to src/styles/tokens.ts`);
