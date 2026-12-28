/**
 * The cloth on the loom: a woven band whose zari (gold) supplementary weft
 * floats spell technology into a traditional border. Every glyph is a 9-row
 * bitmap; '#' is a gold float over one warp thread. Pure data and functions.
 */
const G = (rows: string[]) => rows;

export const GLYPHS = {
  diamond: G(['.....', '.....', '..#..', '.#.#.', '#...#', '.#.#.', '..#..', '.....', '.....']),
  lt: G(['....#', '...#.', '..#..', '.#...', '#....', '.#...', '..#..', '...#.', '....#']),
  slash: G(['....#', '....#', '...#.', '...#.', '..#..', '.#...', '.#...', '#....', '#....']),
  gt: G(['#....', '.#...', '..#..', '...#.', '....#', '...#.', '..#..', '.#...', '#....']),
  lbrace: G(['..##', '.#..', '.#..', '.#..', '#...', '.#..', '.#..', '.#..', '..##']),
  rbrace: G(['##..', '..#.', '..#.', '..#.', '...#', '..#.', '..#.', '..#.', '##..']),
  chip: G([
    '..#.#.#.#..',
    '.#########.',
    '##.......##',
    '.#.#####.#.',
    '##.#...#.##',
    '.#.#####.#.',
    '##.......##',
    '.#########.',
    '..#.#.#.#..',
  ]),
  circuit: G([
    '##...........',
    '##########...',
    '.........#...',
    '...###...#...',
    '...#.#####..#',
    '...###.....##',
    '.......#####.',
    '.......#.....',
    '......###....',
  ]),
  // A small neural net: three layers of nodes joined by woven links.
  net: G([
    '.#.......',
    '###..#...',
    '.#.#.....',
    '....#.#.#',
    '.#..###.#',
    '###..#.##',
    '.#.......',
    '.....#...',
    '....###..',
  ]),
} as const;

/** ROSHAN in 8-bit ASCII, one column per letter, MSB on top: the punch card's bits, now woven. */
export function binaryGlyph(word = 'ROSHAN'): string[] {
  const bits = [...word].map((ch) => ch.charCodeAt(0).toString(2).padStart(8, '0'));
  const rows: string[] = ['.'.repeat(word.length * 2 - 1)];
  for (let r = 0; r < 8; r++) rows.push(bits.map((b) => (b[r] === '1' ? '#' : '.')).join('.'));
  return rows;
}

type Glyph = readonly string[];

/** "{ … }": three woven dots between the braces. */
const ELLIPSIS: Glyph = [
  '.....',
  '.....',
  '.....',
  '.....',
  '#.#.#',
  '.....',
  '.....',
  '.....',
  '.....',
];

/** Lays glyphs left to right with a gap, separated by traditional diamonds. */
export function composeBand(cols: number, sequence: Glyph[], gap = 3): string[] {
  const rows = Array.from({ length: 9 }, () => '');
  let i = 0;
  while (rows[0]!.length < cols) {
    const g = sequence[i % sequence.length]!;
    for (let r = 0; r < 9; r++) rows[r] += (g[r] ?? '').padEnd(g[0]!.length, '.') + '.'.repeat(gap);
    i++;
  }
  // Centre the composition on the cloth.
  const extra = rows[0]!.length - cols;
  const left = Math.floor(extra / 2);
  return rows.map((row) => row.slice(left, left + cols));
}

/** The default woven band: code, chip, ROSHAN, braces, circuit, a small net. */
export function techBand(cols: number): string[] {
  const g = GLYPHS;
  const join = (...gs: Glyph[]) =>
    Array.from({ length: 9 }, (_, r) => gs.map((x) => x[r]).join('.'));
  return composeBand(cols, [
    g.diamond,
    join(g.lt, g.slash, g.gt),
    g.diamond,
    g.chip,
    g.diamond,
    binaryGlyph(),
    g.diamond,
    join(g.lbrace, ELLIPSIS, g.rbrace),
    g.diamond,
    g.circuit,
    g.diamond,
    g.net,
  ]);
}

/** One path of small rounded floats for every '#' cell (one DOM node, not hundreds). */
export function floatsPath(
  rows: string[],
  cellW: number,
  cellH: number,
  ox: number,
  oy: number,
): string {
  const w = cellW - 1.5;
  const h = cellH - 1.6;
  let d = '';
  rows.forEach((row, r) => {
    for (let c = 0; c < row.length; c++) {
      if (row[c] !== '#') continue;
      const x = +(ox + c * cellW + 0.75).toFixed(2);
      const y = +(oy + r * cellH + 0.8).toFixed(2);
      d += `M${x} ${y}h${w}v${h}h${-w}z`;
    }
  });
  return d;
}
