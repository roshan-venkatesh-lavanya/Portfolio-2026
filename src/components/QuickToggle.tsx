'use client';

import { useSyncExternalStore } from 'react';
import { saveMode, type ViewMode } from '@/src/motion/mode';
import { motionStore, useMotion } from '@/src/motion/store';
import styles from './QuickToggle.module.css';

/**
 * "Skip the cinema" / "Play the cinema". Without JavaScript it is a link to
 * /?view=quick (the server always renders Quick View). With JavaScript it
 * switches modes in place and remembers the choice.
 */
export function QuickToggle() {
  const mode = useMotion((s) => s.mode);
  // The server (and hydration) render the link; the client switches to the
  // in-place button on the home page, where <Cinema /> keeps the mode in sync.
  const onHome = useSyncExternalStore(
    noop,
    () => location.pathname === '/',
    () => false,
  );
  if (!onHome) {
    return (
      // A full navigation is intended: switching modes reloads the page without JavaScript.
      // eslint-disable-next-line @next/next/no-html-link-for-pages
      <a className={styles.toggle} href="/?view=quick" data-quick-toggle>
        Skip the cinema
      </a>
    );
  }
  const next: ViewMode = mode === 'cinema' ? 'quick' : 'cinema';
  return (
    <button
      type="button"
      className={styles.toggle}
      data-quick-toggle
      onClick={() => {
        saveMode(next);
        motionStore.getState().setMode(next);
      }}
    >
      {mode === 'cinema' ? 'Skip the cinema' : 'Play the cinema'}
    </button>
  );
}

const noop = () => () => {};
