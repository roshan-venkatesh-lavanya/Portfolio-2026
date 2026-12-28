import { achievements } from '@/content/achievements';
import { Rich } from '../Rich';
import { Section } from '../Section';
import s from './sections.module.css';
import styles from './Achievements.module.css';

export function Achievements() {
  return (
    <Section scene="achievements" title="Achievements" className={styles.field}>
      <ul className={styles.list}>
        {achievements.map((a) => (
          <li key={a.id} className={`${s.card} ${styles.card}`}>
            {a.metric ? <p className={styles.metric}>{a.metric}</p> : null}
            <h3>
              <Rich text={a.title} />
            </h3>
            {a.detail ? (
              <p>
                <Rich text={a.detail} />
              </p>
            ) : null}
          </li>
        ))}
      </ul>
    </Section>
  );
}
