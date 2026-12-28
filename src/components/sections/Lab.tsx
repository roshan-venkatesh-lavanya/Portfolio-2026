import { currentlyLearning, lab } from '@/content/projects';
import { Rich } from '../Rich';
import { Section } from '../Section';
import { TodoMark } from '../TodoMark';
import { Chips, ProjectLinks } from './parts';
import s from './sections.module.css';
import styles from './Lab.module.css';

export function Lab() {
  return (
    <Section scene="lab" title="Lab">
      <ul className={s.grid3}>
        {lab.map((p) => (
          <li key={p.slug} className={`${s.card} ${styles.pinned}`}>
            {p.mediaTodo ? (
              <div className={styles.photo}>
                <TodoMark id={p.mediaTodo} />
              </div>
            ) : null}
            <p className={s.meta}>{p.tags}</p>
            <h3>{p.title}</h3>
            <p>
              <Rich text={p.summary} />
            </p>
            <Chips items={p.stack} label="Stack" />
            <ProjectLinks links={p.links} title={p.title} slug={p.slug} />
          </li>
        ))}
      </ul>
      <p className={styles.learning}>
        <span className={s.meta}>Currently learning</span> <Rich text={currentlyLearning} />
      </p>
    </Section>
  );
}
