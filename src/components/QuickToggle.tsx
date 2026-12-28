import styles from './QuickToggle.module.css';

/**
 * "Skip the cinema" control. Phase 1: Quick View is the only mode, so this is
 * a plain link that works without JavaScript. Phase 3 upgrades it to a
 * persistent toggle.
 */
export function QuickToggle() {
  return (
    // A full navigation is intended: switching modes reloads the page without JavaScript.
    // eslint-disable-next-line @next/next/no-html-link-for-pages
    <a className={styles.toggle} href="/?view=quick" data-quick-toggle>
      Skip the cinema
    </a>
  );
}
