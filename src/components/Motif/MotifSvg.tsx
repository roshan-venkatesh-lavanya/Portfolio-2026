import { useId } from 'react';
import styles from './Motif.module.css';

export interface MotifProps {
  /** Rendered width in px; height follows the viewBox ratio. Omit to fill the container. */
  size?: number;
  /** Accessible name. Without it the motif is decorative and hidden from assistive tech. */
  title?: string;
  className?: string;
  /** Stroke width in px at 1×, between 1.25 and 2. Strokes do not scale with size. */
  stroke?: number;
  /** Start with the line art undrawn; add the `is-drawn` class (or data-drawn) to draw it on. */
  draw?: boolean;
}

interface MotifSvgProps extends MotifProps {
  viewBox: string;
  children: React.ReactNode;
}

/**
 * Shared wrapper for every motif in the library.
 *
 * Drawing rules (see Design system › Motif library in the requirements):
 * - Single-weight line art, `stroke="currentColor"`, no hard-coded colours.
 *   Set colour with CSS `color` (terracotta on muslin, zari gold on dark).
 * - Every stroked path sets `pathLength={1}` so draw-on animates
 *   stroke-dashoffset from 1 to 0, whatever the path's real length.
 * - Optional fills live in a `<g className="motif-fill">` group, which fades in
 *   200 ms after the stroke completes.
 * - All motifs are original drawings, never traced from a reference.
 */
export function MotifSvg({
  viewBox,
  size,
  title,
  className,
  stroke = 1.5,
  draw = false,
  children,
}: MotifSvgProps) {
  const id = useId();
  const [, , w, h] = viewBox.split(/\s+/).map(Number) as [number, number, number, number];
  return (
    <svg
      viewBox={viewBox}
      width={size}
      height={size ? (size * h) / w : undefined}
      className={`${styles.motif} ${draw ? styles.undrawn : ''} ${className ?? ''}`}
      fill="none"
      stroke="currentColor"
      strokeWidth={stroke}
      strokeLinecap="round"
      strokeLinejoin="round"
      focusable="false"
      {...(title ? { role: 'img', 'aria-labelledby': id } : { 'aria-hidden': true })}
    >
      {title ? <title id={id}>{title}</title> : null}
      {children}
    </svg>
  );
}
