import { identity } from '@/content/identity';
import styles from './SiteFooter.module.css';

/**
 * Site footer. Visually it is the end of the Paithani pallu (it shares the
 * Contact scene's ground); structurally it sits after <main> so it is the
 * page's contentinfo landmark.
 */
export function SiteFooter() {
  const year = new Date().getFullYear();
  return (
    <footer className={styles.footer} data-tone="dark">
      <div className={styles.inner}>
        <p>
          © {year} {identity.name}
        </p>
        <ul className={styles.links}>
          <li>
            <a href="/colophon">Colophon</a>
          </li>
          <li>
            <a href={identity.sourceCode}>Source code</a>
          </li>
        </ul>
        <p className={styles.woven}>{identity.footerLine}</p>
      </div>
    </footer>
  );
}
