import type { SceneId } from '@/content/scenes';
import styles from './TextileHeader.module.css';

/**
 * Static textile header for Quick View. Phase 1 placeholder drawn with CSS
 * gradients; replaced by each scene's fallback frame in later phases.
 */
export function TextileHeader({ scene }: { scene: SceneId }) {
  return <div className={`${styles.band} ${styles[scene] ?? ''}`} aria-hidden="true" />;
}
