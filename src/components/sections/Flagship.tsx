import { flagship } from '@/content/projects';
import { Rich } from '../Rich';
import { Section } from '../Section';
import { Chips, Metrics, ProjectLinks } from './parts';
import s from './sections.module.css';
import styles from './Flagship.module.css';

export function Flagship() {
  return (
    <Section scene="flagship" title="Flagship project">
      <article className={styles.card} aria-labelledby="flagship-name">
        <p className={s.meta}>{flagship.tags}</p>
        <h3 id="flagship-name" className={styles.name}>
          {flagship.title}
          {flagship.subtitle ? <span className={styles.sub}>{flagship.subtitle}</span> : null}
        </h3>
        <p className={s.lede}>
          <Rich text={flagship.summary} />
        </p>
        <ul className={styles.layers} aria-label="Two layers woven together">
          <li>
            <span className={styles.layerTag}>Warp</span> {flagship.layers.warp}
          </li>
          <li>
            <span className={styles.layerTag}>Weft</span> {flagship.layers.weft}
          </li>
        </ul>
        <Metrics items={flagship.metrics} />
        <Chips items={flagship.stack} label="Stack" />
        <p>
          <a
            className={s.btn}
            href={flagship.links.caseStudy}
            data-event="case_study_open"
            data-slug={flagship.slug}
          >
            Read the case study
          </a>
        </p>
        <ProjectLinks
          links={{ repo: flagship.links.repo, demo: flagship.links.demo }}
          title={flagship.title}
          slug={flagship.slug}
        />
      </article>
    </Section>
  );
}
