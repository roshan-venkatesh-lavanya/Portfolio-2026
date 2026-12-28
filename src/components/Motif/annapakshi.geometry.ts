import type { MotifGeometry } from './geometry.ts';
import { gridLine, traceBitmap } from './trace.ts';

/**
 * Annapakshi emblem: the celestial swan of Kanchipuram silk, in profile
 * facing right, tail plume curling into a spiral. Drawn on a 24-cell grid so
 * the outline steps like a jacquard-woven motif. Original design.
 */
const body = [
  '........................',
  '........................',
  '...............###......',
  '..............#####.....',
  '..............######....',
  '..............########..',
  '...............#####....',
  '................###.....',
  '...............####.....',
  '..............####......',
  '.............#####......',
  '............######......',
  '............#######.....',
  '...........#########....',
  '.......##############...',
  '.....################...',
  '....#################...',
  '....################....',
  '.....##############.....',
  '.......###########......',
  '.........#######........',
  '........................',
  '........................',
  '........................',
];

const C = 2; // 24 cells in a 48-unit viewBox

export const annapakshi: MotifGeometry = {
  viewBox: '0 0 48 48',
  strokes: [
    ...traceBitmap(body, C),
    // Tail plume: rises from the back and curls inward.
    gridLine(
      [
        [7, 14],
        [4, 11],
        [4, 6],
        [6, 4],
        [9, 4],
        [11, 6],
        [11, 8],
        [9, 10],
        [8, 10],
        [7, 9],
        [7, 7],
        [8, 7],
      ],
      C,
    ),
    // Wing: a stepped feather line echoing the belly.
    gridLine(
      [
        [7, 16],
        [9, 18],
        [13, 18],
        [16, 15],
      ],
      C,
    ),
  ],
  dots: [[34, 8, 1.1]],
};
