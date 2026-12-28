import { kolamChain } from './Motif/kolam.geometry';
import { GeometryMotif } from './Motif/GeometryMotif';
import styles from './KolamRule.module.css';

/** A small kolam separator between content blocks. Decorative. */
export function KolamRule() {
  return (
    <div className={styles.rule} aria-hidden="true">
      <GeometryMotif geometry={kolamChain} size={96} stroke={1.25} />
    </div>
  );
}
