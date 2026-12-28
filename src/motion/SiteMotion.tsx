'use client';

import { useEffect } from 'react';
import { motionStore } from './store';
import type { SceneId } from '@/content/scenes';

/**
 * Persistent UI behaviour, in both modes and on every page: the nav bar hides
 * on scroll down and returns on scroll up; the progress thread fills with
 * scroll and marks the scene in view. Reads native scroll events, which Lenis
 * also fires, so it needs no knowledge of the cinema engine.
 */
export function SiteMotion() {
  useEffect(() => {
    const nav = document.querySelector<HTMLElement>('[data-nav]');
    const thread = document.querySelector<HTMLElement>('[data-progress-thread]');
    const sections = [...document.querySelectorAll<HTMLElement>('main section[data-scene]')];
    const knots = thread ? [...thread.querySelectorAll<HTMLAnchorElement>('a[href^="#"]')] : [];
    let lastY = window.scrollY;
    let frame = 0;
    let active: string | null = null;

    const update = () => {
      frame = 0;
      const y = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (nav) {
        const down = y > lastY + 2;
        const up = y < lastY - 2;
        if (down && y > nav.offsetHeight * 2) nav.setAttribute('data-hidden', '');
        else if (up || y < nav.offsetHeight) nav.removeAttribute('data-hidden');
      }
      lastY = y;
      if (thread)
        thread.style.setProperty('--progress', String(max > 0 ? Math.min(1, y / max) : 1));
      const mid = window.innerHeight / 2;
      const current = sections.find((s) => {
        const r = s.getBoundingClientRect();
        return r.top <= mid && r.bottom > mid;
      });
      const id = current?.dataset.scene ?? null;
      if (id !== active) {
        active = id;
        motionStore.setState({ active: id as SceneId | null });
        const anchor = current?.id;
        for (const k of knots) {
          if (k.hash === `#${anchor}`) k.setAttribute('aria-current', 'true');
          else k.removeAttribute('aria-current');
        }
      }
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);
  return null;
}
