import { schools } from '@/content/education';
import { research } from '@/content/projects';
import { Rich } from '../Rich';
import { Section } from '../Section';
import { Chips, ProjectLinks } from './parts';
import s from './sections.module.css';
import styles from './Education.module.css';

export function Education() {
  return (
    <Section scene="education" title="Education and research">
      <ul className={s.grid3}>
        {schools.map((sc) => (
          <li key={sc.id} className={`${s.card} ${styles.sheer}`}>
            <p className={s.meta}>
              {sc.location} · {sc.dates}
            </p>
            <h3>{sc.name}</h3>
            {sc.unit ? <p>{sc.unit}</p> : null}
            <p>
              <Rich text={sc.degree} />
            </p>
            <Chips items={sc.coursework} label="Coursework" />
          </li>
        ))}
        <li className={`${s.card} ${styles.sheer} ${styles.research}`}>
          <p className={s.meta}>Research · {research.tags}</p>
          <h3>
            {research.title}
            {research.subtitle ? <span className={styles.sub}>{research.subtitle}</span> : null}
          </h3>
          <p>
            <Rich text={research.summary} />
          </p>
          <ProjectLinks links={research.links} title={research.title} slug={research.slug} />
        </li>
      </ul>
    </Section>
  );
}
