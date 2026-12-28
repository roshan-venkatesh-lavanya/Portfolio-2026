import { identity } from '@/content/identity';
import { CharmRow } from '../Charm/CharmRow';
import { Section } from '../Section';
import s from './sections.module.css';
import styles from './Hero.module.css';

export function Hero() {
  return (
    <Section scene="hero" labelledBy="hero-name" className={styles.hero} headerPosition="after">
      <div className={styles.nameWrap}>
        <h1 id="hero-name" className={`${styles.name} zari-text`}>
          {identity.name}
        </h1>
        {/* Cinema: the gold weft that crosses as each line of the name is woven in. */}
        <span className={styles.weftBar} aria-hidden="true" data-weft />
      </div>
      <p className={styles.role} data-reveal>
        {identity.roleLine}
      </p>
      <p className={styles.identity} data-reveal>
        {identity.identityLine}
      </p>
      <ul className={s.actions} data-reveal>
        <li>
          <a className={s.btn} href="#work">
            View work
          </a>
        </li>
        <li>
          <a className={s.btnSecondary} href={identity.resume.href} data-event="resume_download">
            Résumé
          </a>
        </li>
      </ul>
      <CharmRow className={styles.charms} data-reveal />
    </Section>
  );
}
