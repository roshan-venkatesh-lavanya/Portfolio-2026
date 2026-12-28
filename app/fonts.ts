import localFont from 'next/font/local';

// Self-hosted Latin subsets from @fontsource (OFL-1.1). See assets/LICENSES.md.
export const bodoni = localFont({
  src: '../node_modules/@fontsource-variable/bodoni-moda/files/bodoni-moda-latin-opsz-normal.woff2',
  variable: '--font-bodoni',
  weight: '400 900',
  display: 'swap',
  preload: true,
  adjustFontFallback: 'Times New Roman',
});

export const manrope = localFont({
  src: '../node_modules/@fontsource-variable/manrope/files/manrope-latin-wght-normal.woff2',
  variable: '--font-manrope',
  weight: '200 800',
  display: 'swap',
  preload: true,
  adjustFontFallback: 'Arial',
});

export const plexMono = localFont({
  src: '../node_modules/@fontsource/ibm-plex-mono/files/ibm-plex-mono-latin-400-normal.woff2',
  variable: '--font-plex-mono',
  weight: '400',
  display: 'swap',
  preload: false,
  adjustFontFallback: false,
  fallback: ['ui-monospace', 'Menlo', 'monospace'],
});
