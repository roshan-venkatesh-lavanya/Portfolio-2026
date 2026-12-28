'use client';

import { useEffect, useId, useRef, useState } from 'react';
import type { PersonalCharm } from '@/content/personal';
import { GeometryMotif } from '../Motif/GeometryMotif';
import { charms } from '../Motif/charms.geometry';
import styles from './Charm.module.css';

type State = 'auto' | 'open' | 'closed';

/**
 * A small gold charm with a note about Roshan beyond work.
 *
 * The note is server-rendered text tied to the button with aria-describedby, so
 * it is announced on focus and shown on hover or focus by CSS alone (works
 * without JavaScript). The script adds the WCAG 1.4.13 extras: tap to toggle,
 * Escape to dismiss without moving the pointer or focus.
 */
export function Charm({ charm }: { charm: PersonalCharm }) {
  const tipId = useId();
  const ref = useRef<HTMLLIElement>(null);
  const [state, setState] = useState<State>('auto');

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      if (state === 'open' || el.matches(':hover, :focus-within')) setState('closed');
    };
    const onDown = (e: PointerEvent) => {
      if (state === 'open' && !el.contains(e.target as Node)) setState('auto');
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onDown);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', onDown);
    };
  }, [state]);

  // Leaving the charm re-arms hover and focus after a dismissal.
  const reset = (e: React.FocusEvent | React.PointerEvent) => {
    if ('relatedTarget' in e && e.relatedTarget && ref.current?.contains(e.relatedTarget as Node))
      return;
    if (state === 'closed') setState('auto');
  };

  return (
    <li ref={ref} className={styles.charm} data-state={state} onPointerLeave={reset} onBlur={reset}>
      <button
        type="button"
        className={styles.button}
        aria-describedby={tipId}
        aria-expanded={state === 'open'}
        onClick={() => setState((s) => (s === 'open' ? 'closed' : 'open'))}
      >
        <GeometryMotif geometry={charms[charm.id]} className={styles.icon} stroke={1.5} />
        <span className="sr-only">{charm.label}</span>
      </button>
      <span id={tipId} role="tooltip" className={styles.tip}>
        {charm.note}
      </span>
    </li>
  );
}
