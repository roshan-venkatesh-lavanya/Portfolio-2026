import { identity } from '@/content/identity';
import { PunchCard } from '../PunchCard';
import { Section } from '../Section';
import styles from './Prologue.module.css';

export function Prologue() {
  return (
    <Section
      scene="loom"
      ariaLabel="Prologue: the Jacquard loom"
      className={styles.prologue}
      headerSlot={<PunchCard className={styles.card} />}
    >
      <p className={styles.line}>I weave with code.</p>
      {/* First-viewport lockup for the cinematic prologue; hidden in Quick View, where the hero follows directly. */}
      <div className={styles.lockup} data-cinema-only>
        <p className={styles.lockupName}>{identity.name}</p>
        <p className={styles.lockupRole}>{identity.roleLine}</p>
        <p className={styles.hint}>Scroll to weave</p>
      </div>
    </Section>
  );
}
