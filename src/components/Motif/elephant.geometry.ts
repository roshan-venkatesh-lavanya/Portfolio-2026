import type { MotifGeometry } from './geometry.ts';
import { gridLine, traceBitmap } from './trace.ts';

/**
 * Elephant in the stepped manner of Patan Patola double ikat, where every
 * edge lands on the thread grid. Facing right, trunk curled, caparison on its
 * back. Seeds the flagship's Patola tile. Original design.
 */
const body = [
  '............................',
  '...................####.....',
  '........################....',
  '......###################...',
  '.....#####################..',
  '....######################..',
  '....######################..',
  '....######################..',
  '....######################..',
  '....##################.###..',
  '....##################.###..',
  '....##################.###..',
  '.....####..####..###...###..',
  '.....####..####..###...###.#',
  '.....####..####..###...#####',
  '.....####..####..###........',
  '............................',
];

const C = 2;

export const elephant: MotifGeometry = {
  viewBox: '0 0 56 34',
  strokes: [
    ...traceBitmap(body, C),
    // Ear
    gridLine(
      [
        [17, 4],
        [17, 9],
        [19, 11],
        [20, 11],
      ],
      C,
    ),
    // Caparison (jhool) with a stepped hem
    gridLine(
      [
        [7, 4],
        [7, 9],
        [8, 10],
        [9, 9],
        [10, 10],
        [11, 9],
        [12, 10],
        [13, 9],
        [14, 10],
        [15, 9],
        [15, 4],
      ],
      C,
    ),
    // Tail
    gridLine(
      [
        [4, 6],
        [3, 7],
        [3, 10],
      ],
      C,
    ),
  ],
  dots: [
    [43, 11, 1.1],
    // Caparison border dots
    [18, 13, 0.8],
    [22, 13, 0.8],
    [26, 13, 0.8],
  ],
};
