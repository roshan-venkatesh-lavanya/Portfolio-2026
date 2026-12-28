/**
 * Writes app/icon.svg (the favicon) from the Annapakshi emblem geometry, so
 * the favicon can never drift from the emblem, and the maanga list bullet. Colours are literal because a
 * favicon cannot read CSS custom properties: kajal ground, zari-gold line.
 *
 *   node --experimental-strip-types scripts/icons.ts
 */
import { mkdirSync, writeFileSync } from 'node:fs';
import { annapakshi } from '../src/components/Motif/annapakshi.geometry.ts';
import { maangaDotted } from '../src/components/Motif/maanga.geometry.ts';

const KAJAL = '#16110F';
const GOLD = '#C9A227';

const [x, y, w, h] = annapakshi.viewBox.split(/\s+/).map(Number) as [
  number,
  number,
  number,
  number,
];
const pad = w * 0.04;
const vb = `${x - pad} ${y - pad} ${w + 2 * pad} ${h + 2 * pad}`;
const svg =
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}">` +
  `<rect x="${x - pad}" y="${y - pad}" width="${w + 2 * pad}" height="${h + 2 * pad}" rx="${w * 0.1}" fill="${KAJAL}"/>` +
  `<g fill="none" stroke="${GOLD}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">` +
  annapakshi.strokes.map((d) => `<path d="${d}"/>`).join('') +
  `</g>` +
  (annapakshi.dots ?? [])
    .map(([cx, cy, r]) => `<circle cx="${cx}" cy="${cy}" r="${r * 1.4}" fill="${GOLD}"/>`)
    .join('') +
  `</svg>\n`;

writeFileSync('app/icon.svg', svg);
console.log('Wrote app/icon.svg');

// List bullet: the maanga outline with one seed dot, used as a CSS mask so
// the bullet takes the text colour. Heavier stroke: it renders at ~14 px.
mkdirSync('public/motifs', { recursive: true });
const bullet =
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${maangaDotted.viewBox}">` +
  `<path d="${maangaDotted.strokes[0]}" fill="none" stroke="#000" stroke-width="6" stroke-linejoin="round"/>` +
  `<circle cx="31" cy="52" r="7"/></svg>\n`;
writeFileSync('public/motifs/maanga-bullet.svg', bullet);
console.log('Wrote public/motifs/maanga-bullet.svg');
