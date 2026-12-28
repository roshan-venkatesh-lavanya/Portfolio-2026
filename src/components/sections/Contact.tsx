import { identity } from '@/content/identity';
import { Mail } from 'lucide-react';
import { GeometryMotif } from '../Motif/GeometryMotif';
import { yazhi } from '../Motif/yazhi.geometry';
import { Rich } from '../Rich';
import { Section } from '../Section';
import s from './sections.module.css';
import styles from './Contact.module.css';

export function Contact() {
  return (
    <Section scene="contact" title={identity.contactHeadline} className={styles.pallu}>
      <div className={styles.layout}>
        <div className={styles.block}>
          <p className={styles.looking}>
            <span className={s.meta}>Looking for</span> <Rich text={identity.availability} />
          </p>
          <ul className={s.actions}>
            <li>
              <a
                className={s.btn}
                href={`mailto:${identity.email}`}
                data-event="contact_click"
                data-channel="email"
              >
                <Mail aria-hidden="true" size={18} strokeWidth={1.5} />
                Email
              </a>
            </li>
            <li>
              <a
                className={s.btnSecondary}
                href={identity.linkedin}
                data-event="contact_click"
                data-channel="linkedin"
              >
                LinkedIn
              </a>
            </li>
            <li>
              <a
                className={s.btnSecondary}
                href={identity.github}
                data-event="contact_click"
                data-channel="github"
              >
                GitHub
              </a>
            </li>
            <li>
              <a
                className={s.btnSecondary}
                href={identity.resume.href}
                data-event="resume_download"
              >
                Résumé
              </a>
            </li>
          </ul>
          <p className={styles.email}>
            <a href={`mailto:${identity.email}`}>{identity.email}</a>
          </p>
        </div>
        <GeometryMotif geometry={yazhi} className={styles.guardian} />
      </div>
    </Section>
  );
}
