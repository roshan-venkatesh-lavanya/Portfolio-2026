import { about } from '@/content/about';
import { KolamRule } from '../KolamRule';
import { Jharokha } from '../Jharokha/Jharokha';
import { Section } from '../Section';
import { TodoBlock } from '../TodoMark';
import s from './sections.module.css';
import styles from './About.module.css';

export function About() {
  return (
    <Section scene="about" title="About">
      <div className={styles.layout}>
        <figure className={styles.portrait}>
          <Jharokha ratio={4 / 5}>
            <div className={s.framePlaceholder}>
              <TodoBlock id="PORTRAIT" />
            </div>
          </Jharokha>
        </figure>
        <div className={styles.copy}>
          {about.copy.map((p) => (
            <p key={p.slice(0, 24)} className={s.lede}>
              {p}
            </p>
          ))}
        </div>
        <aside className={styles.facts} aria-label="Quick facts">
          <ul className={s.bullets}>
            {about.quickFacts.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
          <p>{about.leadership}</p>
        </aside>
      </div>

      <KolamRule />
      <ol className={styles.panels} aria-label="Story so far">
        {about.panels.map((p, i) => (
          <li key={p.id} className={styles.panel}>
            <span className={styles.panelNo} aria-hidden="true">
              {String(i + 1).padStart(2, '0')}
            </span>
            <h3>{p.place}</h3>
            <p>{p.detail}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}
