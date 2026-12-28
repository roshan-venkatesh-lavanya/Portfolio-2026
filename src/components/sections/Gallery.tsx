import { featured } from '@/content/projects';
import { Jharokha } from '../Jharokha/Jharokha';
import { Rich } from '../Rich';
import { Section } from '../Section';
import { TodoMark } from '../TodoMark';
import { Chips, Metrics, ProjectLinks } from './parts';
import s from './sections.module.css';
import styles from './Gallery.module.css';

export function Gallery() {
  return (
    <Section scene="work" title="Projects">
      <ul className={s.grid4}>
        {featured.map((p) => (
          <li key={p.slug}>
            <article
              className={`${s.card} ${styles.card}`}
              aria-labelledby={`p-${p.slug}`}
              data-motif={p.motif}
              style={
                {
                  '--ikat-a': `var(--${p.colorway[0]})`,
                  '--ikat-b': `var(--${p.colorway[1]})`,
                } as React.CSSProperties
              }
            >
              <Jharokha ratio={16 / 10}>
                <div className={`${s.framePlaceholder} ${styles.media}`}>
                  {p.mediaTodo ? <TodoMark id={p.mediaTodo} /> : null}
                </div>
              </Jharokha>
              <p className={s.meta}>{p.tags}</p>
              <h3 id={`p-${p.slug}`}>{p.title}</h3>
              <p>
                <Rich text={p.summary} />
              </p>
              {p.notes?.map((n) => (
                <p key={n}>
                  <Rich text={n} />
                </p>
              ))}
              <Metrics items={p.metrics} />
              <Chips items={p.stack} label="Stack" />
              <ProjectLinks links={p.links} title={p.title} slug={p.slug} />
            </article>
          </li>
        ))}
      </ul>
    </Section>
  );
}
