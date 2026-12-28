/**
 * Per-frame canvas state, computed once per frame by the Stage from scroll and
 * read by every scene. Mutable on purpose: no React renders while scrolling.
 */
export const canvasState = {
  /** Scene 0 progress, damped like the DOM timeline's scrub. */
  loomP: 0,
  /** How far Scene 1 has entered the viewport, 0..1, before its pin. */
  approach: 0,
  heroP: 0,
  /** Opacity of the loom weave and the saree. */
  loomIn: 0,
  heroIn: 0,
  reduced: false,
};
