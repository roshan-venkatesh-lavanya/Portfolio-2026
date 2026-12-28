import type { SceneId } from '@/content/scenes';
import styles from './TextileHeader.module.css';

/**
 * Static textile header for Quick View. Phase 1 placeholder drawn with CSS
 * gradients; replaced by each scene's fallback frame in later phases.
 */
export function TextileHeader({ scene }: { scene: SceneId }) {
  // Hero and Contact are framed by their real border bands (sceneBands), so
  // the CSS stand-in would only repeat them.
  if (scene === 'hero' || scene === 'contact') return null;
  return <div className={`${styles.band} ${styles[scene] ?? ''}`} aria-hidden="true" />;
}
