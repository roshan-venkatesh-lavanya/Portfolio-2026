import { useId } from 'react';
import { jharokha } from '@/src/components/Motif/jharokha.geometry';
import styles from './Jharokha.module.css';

interface JharokhaProps {
  /** Width / height of the framed media box, e.g. 4 / 5 for the portrait, 16 / 10 for project media. */
  ratio: number;
  /** The media: an <img>, <video>, or a placeholder. It fills the opening and is clipped to the arch. */
  children: React.ReactNode;
  className?: string;
}

/**
 * Jharokha frame: clips media to a cusped arch and draws the arch's line art
 * around it. The arch is generated for the exact ratio, so nothing distorts.
 * The frame is decoration; the media keeps its own accessible name.
 */
export function Jharokha({ ratio, children, className }: JharokhaProps) {
  const id = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const { geometry, clip } = jharokha(ratio);
  const [vx, vy, vw, vh] = geometry.viewBox.split(/\s+/).map(Number) as [
    number,
    number,
    number,
    number,
  ];
  // The opening spans 0..1000 horizontally inside the art's viewBox.
  const insetX = (-vx / vw) * 100;
  const insetTop = (-vy / vh) * 100;
  const openW = (1000 / vw) * 100;
  const openH = (1000 / ratio / vh) * 100;
  return (
    <div className={`${styles.frame} ${className ?? ''}`} style={{ aspectRatio: `${vw} / ${vh}` }}>
      <svg className={styles.clipDefs} aria-hidden="true" focusable="false" width="0" height="0">
        <clipPath id={`${id}c`} clipPathUnits="objectBoundingBox">
          <path d={clip} />
        </clipPath>
      </svg>
      <div
        className={styles.opening}
        style={{
          left: `${insetX}%`,
          top: `${insetTop}%`,
          width: `${openW}%`,
          height: `${openH}%`,
          clipPath: `url(#${id}c)`,
        }}
      >
        {children}
      </div>
      <svg
        className={styles.art}
        viewBox={geometry.viewBox}
        aria-hidden="true"
        focusable="false"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {geometry.strokes.map((d, i) => (
          <path key={i} d={d} />
        ))}
      </svg>
    </div>
  );
}
