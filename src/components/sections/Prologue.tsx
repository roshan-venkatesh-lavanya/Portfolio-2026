import { identity } from '@/content/identity';
import { Loom } from '../Loom/Loom';
import { Section } from '../Section';
import styles from './Prologue.module.css';

export function Prologue() {
  return (
    <Section
      scene="loom"
      ariaLabel="Prologue: the handloom"
      className={styles.prologue}
      headerSlot={<Loom className={styles.loom} />}
    >
      <p className={`${styles.line} zari-text`} data-l="line">
        I weave with code.
      </p>
      <p className={styles.nesavu} data-l="nesavu">
        Nesavu (<span lang="ta">நெசவு</span>): weaving, in Tamil
      </p>
      {/* First-viewport lockup for the cinematic prologue; hidden in Quick View, where the hero follows directly. */}
      <div className={styles.lockup} data-cinema-only>
        <p className={styles.lockupName}>{identity.name}</p>
        <p className={styles.lockupRole}>{identity.roleLine}</p>
        <p className={styles.hint}>Scroll to weave</p>
      </div>
    </Section>
  );
}
