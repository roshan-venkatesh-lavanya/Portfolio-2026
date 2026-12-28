import { scenes } from '@/content/scenes';
import styles from './ProgressThread.module.css';

/**
 * Progress thread. Phase 1: plain anchor navigation. Desktop shows a gold
 * thread on the right edge with a bandhani knot per scene; mobile shows a
 * bar along the bottom that opens a sheet. Only one list is ever rendered
 * visible, so assistive tech sees a single list of links.
 */
export function ProgressThread() {
  return (
    <nav aria-label="Scenes" className={styles.nav} data-progress-thread>
      <ol className={styles.thread}>
        {scenes.map((s) => (
          <li key={s.id}>
            <a href={`#${s.anchor}`} className={styles.knot}>
              <span className={styles.dot} aria-hidden="true" />
              <span className={styles.label}>{s.label}</span>
            </a>
          </li>
        ))}
      </ol>

      <details className={styles.mobile}>
        <summary className={styles.bar}>
          <span className={styles.barLine} aria-hidden="true">
            {scenes.map((s) => (
              <span key={s.id} className={styles.barKnot} />
            ))}
          </span>
          <span className="sr-only">Scenes</span>
        </summary>
        <ol className={styles.list}>
          {scenes.map((s) => (
            <li key={s.id}>
              <a href={`#${s.anchor}`}>
                <span className={styles.listNo}>{s.number}</span> {s.label}
              </a>
            </li>
          ))}
        </ol>
      </details>
    </nav>
  );
}
