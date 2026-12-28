import { crossings, threadById, threads } from '@/content/skills';
import { Section } from '../Section';
import styles from './Skills.module.css';

export function Skills() {
  return (
    <Section scene="skills" title="Skills">
      <ul className={styles.threads}>
        {threads.map((t) => (
          <li
            key={t.id}
            className={styles.thread}
            style={{ '--thread': `var(--${t.color})` } as React.CSSProperties}
          >
            <h3 className={styles.threadLabel}>
              <span className={styles.swatch} aria-hidden="true" />
              {t.label}
            </h3>
            <ul className={styles.skillList}>
              {t.skills.map((sk) => (
                <li key={sk}>{sk}</li>
              ))}
            </ul>
            <p className={styles.proof}>Proven by: {t.provenBy}</p>
          </li>
        ))}
      </ul>

      <h3 className={styles.crossTitle}>Where the threads cross</h3>
      <ul className={styles.crossings}>
        {crossings.map((c) => {
          const a = threadById(c.a);
          const b = threadById(c.b);
          return (
            <li key={`${c.a}-${c.b}`} className={styles.crossing}>
              <span
                className={styles.cross}
                aria-hidden="true"
                style={
                  { '--a': `var(--${a.color})`, '--b': `var(--${b.color})` } as React.CSSProperties
                }
              />
              <span className={styles.pair}>
                {a.label} × {b.label}
              </span>
              <span className={styles.proofLinks}>
                {c.proof.map((p, i) => (
                  <span key={p.href + p.label}>
                    {i > 0 ? '; ' : null}
                    <a href={p.href}>{p.label}</a>
                  </span>
                ))}
              </span>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}
