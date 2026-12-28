import { personal } from '@/content/personal';
import { Charm } from './Charm';
import styles from './Charm.module.css';

/** The row of personal charms: tiny gold details, each with a note on hover, focus or tap. */
export function CharmRow({ className }: { className?: string }) {
  return (
    <div className={`${styles.row} ${className ?? ''}`}>
      <p className={styles.label} id="beyond-work">
        Beyond work
      </p>
      <ul className={styles.list} aria-labelledby="beyond-work">
        {personal.map((c) => (
          <Charm key={c.id} charm={c} />
        ))}
      </ul>
    </div>
  );
}
