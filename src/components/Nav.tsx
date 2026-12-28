import Link from 'next/link';
import { FileText, Menu } from 'lucide-react';
import { identity } from '@/content/identity';
import { scenes } from '@/content/scenes';
import { Emblem } from './Emblem';
import { QuickToggle } from './QuickToggle';
import styles from './Nav.module.css';

const primary = [
  { href: '/#work', label: 'Work' },
  { href: '/#about', label: 'About' },
  { href: '/#contact', label: 'Contact' },
];

export function ResumeButton({ className }: { className?: string }) {
  const href: string = identity.resume.href;
  const pending = href !== '/resume.pdf';
  return (
    <a
      className={`${styles.resume} ${className ?? ''}`}
      href={href}
      {...(pending ? {} : { target: '_blank', rel: 'noopener' })}
      data-event="resume_download"
    >
      <FileText aria-hidden="true" size={18} strokeWidth={1.5} />
      Résumé
    </a>
  );
}

export function Nav() {
  return (
    <header className={styles.bar} data-nav>
      <div className={styles.inner}>
        <Link href="/" className={styles.home} aria-label={`${identity.name}, home`}>
          <Emblem />
        </Link>

        <nav aria-label="Primary" className={styles.desktop}>
          <ul className={styles.links}>
            {primary.map((l) => (
              <li key={l.href}>
                <Link href={l.href}>{l.label}</Link>
              </li>
            ))}
          </ul>
          <ResumeButton />
          <QuickToggle />
        </nav>

        <div className={styles.mobile}>
          <ResumeButton />
          <details className={styles.menu}>
            <summary className={styles.menuButton}>
              <Menu aria-hidden="true" size={22} strokeWidth={1.5} />
              <span>Menu</span>
            </summary>
            <nav aria-label="Sections" className={styles.sheet}>
              <ul className={styles.bands}>
                {scenes
                  .filter((s) => s.id !== 'work')
                  .map((s) => (
                    <li
                      key={s.id}
                      style={{ '--band': `var(--${s.ground})` } as React.CSSProperties}
                    >
                      <Link href={`/#${s.anchor}`} data-tone={s.tone}>
                        <span className={styles.bandNo}>{s.number}</span>
                        <span>{s.label}</span>
                        <span className={styles.bandTextile}>{s.textile}</span>
                      </Link>
                    </li>
                  ))}
              </ul>
              <QuickToggle />
            </nav>
          </details>
        </div>
      </div>
    </header>
  );
}
