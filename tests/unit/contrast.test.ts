import { describe, expect, it } from 'vitest';
import { colors } from '@/src/styles/tokens';
import { contrast } from '@/src/lib/contrast';

type C = keyof typeof colors;
// Every text/ground pair the site uses. `large` pairs are display text of 24 px or more.
const BODY: [C, C][] = [
  ['ink', 'groundMuslin'],
  ['ink', 'groundMuslinDeep'],
  ['ink', 'jute'],
  ['ink', 'zariGold'],
  ['ink', 'goldTissue'],
  ['ink', 'haldi'],
  // Ink on every stop of the metallic zari gradient (primary buttons, nav Résumé).
  ['ink', 'zariHighlight'],
  ['ivory', 'groundKajal'],
  ['ivory', 'groundMughal'],
  ['ivory', 'silkMaroon'],
  ['ivory', 'ikatIndigo'],
  ['ivory', 'groundPichwai'],
  ['zariGold', 'groundKajal'],
  ['zariGold', 'silkMaroon'],
  ['zariGold', 'ikatIndigo'],
  ['peacockTeal', 'groundMuslin'],
  ['madderRed', 'groundMuslin'],
];
const LARGE: [C, C][] = [
  ['zariGold', 'groundMughal'],
  // Every stop of the metallic gradient text (hero name, prologue line).
  ['goldTissue', 'silkMaroon'],
  ['goldTissue', 'groundKajal'],
  ['zariHighlight', 'silkMaroon'],
  ['zariHighlight', 'groundKajal'],
  ['haldi', 'groundMughal'],
];
// Focus rings and meaningful graphics need 3:1 against their ground.
const NON_TEXT: [C, C][] = [
  ['zariGold', 'groundKajal'],
  ['zariGold', 'silkMaroon'],
  ['zariGold', 'groundMughal'],
  ['zariGold', 'ikatIndigo'],
  ['zariAntique', 'groundMuslin'],
  ['zariAntique', 'groundMuslinDeep'],
  ['terracottaLine', 'groundMuslin'],
];

describe('colour contrast', () => {
  it.each(BODY)('%s on %s meets 4.5:1', (fg, bg) => {
    expect(contrast(colors[fg], colors[bg])).toBeGreaterThanOrEqual(4.5);
  });
  it.each(LARGE)('%s on %s meets 3:1 for large text', (fg, bg) => {
    expect(contrast(colors[fg], colors[bg])).toBeGreaterThanOrEqual(3);
  });
  it.each(NON_TEXT)('%s on %s meets 3:1 for focus and graphics', (fg, bg) => {
    expect(contrast(colors[fg], colors[bg])).toBeGreaterThanOrEqual(3);
  });
});
