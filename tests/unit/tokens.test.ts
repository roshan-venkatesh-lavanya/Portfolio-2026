import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { parseTokens, renderTokensModule } from '@/src/lib/tokens-parse';

const css = readFileSync(new URL('../../src/styles/tokens.css', import.meta.url), 'utf8');
const tokens = parseTokens(css);

// Values approved in the requirements document (Design system).
const APPROVED_COLOURS: Record<string, string> = {
  'ground-muslin': '#F2E6CC',
  'ground-muslin-deep': '#E6D5B0',
  'ground-kajal': '#16110F',
  'ground-pichwai': '#16352A',
  'ground-mughal': '#7A1619',
  'silk-maroon': '#6E1423',
  'zari-gold': '#C9A227',
  'zari-antique': '#8C6A1F',
  'gold-tissue': '#C8922E',
  'madder-red': '#A3262A',
  indigo: '#23407A',
  'ikat-indigo': '#26315C',
  haldi: '#D9A441',
  'rani-pink': '#C8234A',
  'peacock-teal': '#0F4C5C',
  'paithani-orange': '#D8401F',
  'paithani-green': '#2F5A2E',
  'leaf-sage': '#6E7F5A',
  'terracotta-line': '#B85A40',
  jute: '#A88B5C',
  ink: '#2A1E17',
  ivory: '#F3E9D2',
};

const APPROVED_TYPE: Record<string, string> = {
  'fs-display': 'clamp(3rem, 8vw, 8rem)',
  'fs-h1': 'clamp(2.25rem, 5vw, 4.5rem)',
  'fs-h2': 'clamp(1.5rem, 3vw, 2.5rem)',
  'fs-body': 'clamp(1rem, 0.95rem + 0.3vw, 1.125rem)',
  'fs-caption': '0.75rem',
  'fs-metric': 'clamp(2rem, 4vw, 3.5rem)',
};

describe('design tokens', () => {
  it('defines every approved colour with its approved value', () => {
    for (const [name, hex] of Object.entries(APPROVED_COLOURS)) {
      expect(tokens[name]?.toUpperCase(), name).toBe(hex);
    }
  });

  it('defines the approved type scale', () => {
    for (const [name, value] of Object.entries(APPROVED_TYPE)) {
      expect(tokens[name], name).toBe(value);
    }
  });

  it('uses the 4 px spacing scale', () => {
    const scale = [4, 8, 12, 16, 24, 32, 48, 64, 96, 128, 192];
    scale.forEach((px, i) => expect(tokens[`space-${i + 1}`]).toBe(`${px}px`));
  });

  it('keeps tokens.ts in sync with tokens.css', () => {
    const generated = readFileSync(new URL('../../src/styles/tokens.ts', import.meta.url), 'utf8');
    expect(generated).toBe(renderTokensModule(tokens));
  });

  it('defines no colour outside tokens.css', async () => {
    const { globSync } = await import('node:fs');
    const offenders = globSync('{app,src}/**/*.css')
      .filter((f) => !f.endsWith('tokens.css'))
      .filter((f) => /#[0-9a-f]{3,8}\b/i.test(readFileSync(f, 'utf8')));
    expect(offenders).toEqual([]);
  });
});

describe('metallic zari', () => {
  it('builds its gradients only from gold tokens', () => {
    const gold = new Set(['gold-tissue', 'zari-gold', 'zari-highlight']);
    for (const name of ['zari-metal', 'zari-metal-hover']) {
      const refs = [...(tokens[name] ?? '').matchAll(/var\(--([a-z-]+)\)/g)].map((m) => m[1]);
      expect(refs.length, name).toBeGreaterThan(2);
      for (const r of refs) expect(gold.has(r!), `${name} uses ${r}`).toBe(true);
    }
  });
});
