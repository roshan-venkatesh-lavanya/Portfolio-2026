/** Parses the :root block of tokens.css into a flat name/value map. */
export function parseTokens(css: string): Record<string, string> {
  const root = /:root\s*\{([\s\S]*?)\n\}/.exec(css);
  if (!root?.[1]) throw new Error('tokens.css has no :root block');
  const body = root[1].replace(/\/\*[\s\S]*?\*\//g, '');
  const out: Record<string, string> = {};
  for (const m of body.matchAll(/--([a-z0-9-]+)\s*:\s*([^;]+);/g)) {
    out[m[1]!] = m[2]!.trim();
  }
  return out;
}

const HEX = /^#[0-9a-f]{6}$/i;

function camel(name: string): string {
  return name.replace(/-([a-z0-9])/g, (_, c: string) => c.toUpperCase());
}

/** Renders the generated TypeScript module. Colours also get RGB triplets for shaders. */
export function renderTokensModule(tokens: Record<string, string>): string {
  const colours = Object.entries(tokens).filter(([, v]) => HEX.test(v));
  const others = Object.entries(tokens).filter(([, v]) => !HEX.test(v));
  const lines: string[] = [
    '// Generated from src/styles/tokens.css by `pnpm tokens`. Do not edit by hand.',
    '',
    'export const colors = {',
    ...colours.map(([k, v]) => `  ${camel(k)}: '${v.toUpperCase()}',`),
    '} as const;',
    '',
    '/** Linear 0..1 RGB is computed at runtime by shaders; these are sRGB 0..1. */',
    'export const colorsRgb = {',
    ...colours.map(([k, v]) => {
      const n = parseInt(v.slice(1), 16);
      const r = ((n >> 16) & 255) / 255;
      const g = ((n >> 8) & 255) / 255;
      const b = (n & 255) / 255;
      return `  ${camel(k)}: [${r.toFixed(4)}, ${g.toFixed(4)}, ${b.toFixed(4)}],`;
    }),
    '} as const satisfies Record<string, readonly [number, number, number]>;',
    '',
    'export const tokens = {',
    ...others.map(([k, v]) => `  ${camel(k)}: ${JSON.stringify(v)},`),
    '} as const;',
    '',
    '/** CSS custom-property names, for code that sets them at runtime. */',
    'export const cssVar = {',
    ...Object.keys(tokens).map((k) => `  ${camel(k)}: '--${k}',`),
    '} as const;',
    '',
    'export type ColorToken = keyof typeof colors;',
    '',
  ];
  return lines.join('\n');
}
