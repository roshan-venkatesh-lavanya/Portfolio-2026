/**
 * Motif geometry is plain data so it can be previewed outside React
 * (scripts/motif-preview.ts) and reused by shaders as SDF sources later.
 */
export interface MotifGeometry {
  /** e.g. '0 0 120 120' */
  viewBox: string;
  /** Stroked paths (SVG path `d` strings). Each draws on independently. */
  strokes: string[];
  /** Optional filled shapes, faded in after the strokes draw. */
  fills?: string[];
  /** Optional dots drawn as small filled circles: [cx, cy, r]. */
  dots?: [number, number, number][];
}
