import { roles } from '@/content/experience';
import { Rich } from '../Rich';
import { Section } from '../Section';
import s from './sections.module.css';
import styles from './Experience.module.css';

export function Experience() {
  return (
    <Section scene="experience" title="Experience">
      <ol className={styles.timeline}>
        {roles.map((r) => (
          <li key={r.id} className={styles.role}>
            <h3 className={styles.title}>
              {r.title}, <span className={styles.org}>{r.org}</span>
            </h3>
            <p className={s.meta}>
              {r.location} · <Rich text={r.dates} />
            </p>
            {r.notice ? (
              <p className={styles.notice}>
                <Rich text={r.notice} />
              </p>
            ) : null}
            <ul className={s.bullets}>
              {r.bullets.map((b) => (
                <li key={b.slice(0, 40)}>
                  <Rich text={b} />
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </Section>
  );
}
