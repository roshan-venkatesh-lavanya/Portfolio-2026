import type Lenis from 'lenis';
import { scenes } from '@/content/scenes';
import { buildHero } from './scenes/hero';
import { buildLoom } from './scenes/loom';
import type { SceneBuilder, SceneTimeline } from './scenes/types';
import { sceneProgress, sceneRange, sceneVisibility } from './store';

export interface EngineOptions {
  reduced: boolean;
  portrait: boolean;
  touch: boolean;
  canvas: boolean;
}

const builders: Partial<Record<string, SceneBuilder>> = { loom: buildLoom, hero: buildHero };

interface Running {
  stop: () => void;
  scrollToHash: (hash: string, immediate?: boolean) => boolean;
}

let running: Running | null = null;

/**
 * The cinema scroll engine (Motion system › Scroll engine). Loaded only in
 * cinema mode. Lenis smooths wheel scrolling on desktop and stays off for
 * touch; ScrollTrigger pins each scene and scrubs its timeline, writing
 * progress into sceneProgress for the canvas. Nothing is scroll-jacked:
 * native find, anchors and keyboard scrolling keep working.
 */
export async function startEngine(opts: EngineOptions): Promise<Running> {
  stopEngine();
  const [{ gsap }, { ScrollTrigger }, { SplitText }] = await Promise.all([
    import('gsap'),
    import('gsap/ScrollTrigger'),
    import('gsap/SplitText'),
  ]);
  gsap.registerPlugin(ScrollTrigger, SplitText);
  ScrollTrigger.config({ ignoreMobileResize: true });

  let lenis: Lenis | null = null;
  let raf: ((time: number) => void) | null = null;
  if (!opts.touch && !opts.reduced) {
    const { default: LenisImpl } = await import('lenis');
    lenis = new LenisImpl({ lerp: 0.1, smoothWheel: true, syncTouch: false });
    lenis.on('scroll', ScrollTrigger.update);
    raf = (time) => lenis?.raf(time * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);
  }

  const built = new Map<string, { st: ScrollTrigger | null; scene: SceneTimeline }>();
  const visibility: ScrollTrigger[] = [];
  const ctx = gsap.context(() => {
    for (const meta of scenes) {
      const section = document.querySelector<HTMLElement>(`section[data-scene="${meta.id}"]`);
      if (!section) continue;
      visibility.push(
        ScrollTrigger.create({
          trigger: section,
          start: 'top bottom',
          end: 'bottom top',
          onToggle: (self) => {
            sceneVisibility[meta.id] = self.isActive ? 1 : 0;
          },
        }),
      );
      const build = builders[meta.id];
      if (!build) continue;
      const scene = build(section, {
        gsap,
        SplitText,
        portrait: opts.portrait,
        canvas: opts.canvas,
      });
      const proxy = { p: 0 };
      scene.timeline.to(
        proxy,
        {
          p: 1,
          duration: 1,
          ease: 'none',
          onUpdate: () => {
            sceneProgress[meta.id] = proxy.p;
          },
        },
        0,
      );
      const pinVh = opts.portrait ? meta.pin.mobile : meta.pin.desktop;
      if (opts.reduced || pinVh === 0) {
        // Reduced motion: no pins and no scrubbing; the scene sits settled.
        scene.timeline.progress(scene.settle);
        sceneProgress[meta.id] = scene.settle;
        built.set(meta.id, { st: null, scene });
        continue;
      }
      const st = ScrollTrigger.create({
        trigger: section,
        start: 'top top',
        end: `+=${pinVh}%`,
        pin: true,
        pinSpacing: true,
        scrub: opts.touch ? true : 1,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        animation: scene.timeline,
        onRefresh: (self) => {
          sceneRange[meta.id] = { start: self.start, end: self.end };
        },
      });
      built.set(meta.id, { st, scene });
    }
  });

  const scrollToHash = (hash: string, immediate = false): boolean => {
    let target: HTMLElement | null = null;
    try {
      target = document.querySelector<HTMLElement>(hash);
    } catch {
      return false;
    }
    const section = target?.closest<HTMLElement>('section[data-scene]');
    if (!target || !section) return false;
    const entry = built.get(section.dataset.scene ?? '');
    let y: number;
    if (entry?.st) {
      y = entry.st.start + (entry.st.end - entry.st.start) * entry.scene.settle;
    } else {
      const navH = document.querySelector<HTMLElement>('[data-nav]')?.offsetHeight ?? 0;
      y = target.getBoundingClientRect().top + window.scrollY - (target === section ? 0 : navH);
    }
    if (lenis) lenis.scrollTo(y, { immediate, duration: 1.4 });
    else window.scrollTo({ top: y, behavior: immediate || opts.reduced ? 'instant' : 'smooth' });
    if (!section.hasAttribute('tabindex')) section.setAttribute('tabindex', '-1');
    section.focus({ preventScroll: true });
    return true;
  };

  // Same-page anchor links land on the scene's settled state.
  const onClick = (e: MouseEvent) => {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey) return;
    const a = (e.target as Element | null)?.closest<HTMLAnchorElement>('a[href*="#"]');
    if (!a || a.pathname !== location.pathname || !a.hash) return;
    if (scrollToHash(a.hash)) {
      e.preventDefault();
      history.pushState(null, '', a.hash);
      a.closest('details')?.removeAttribute('open');
    }
  };
  document.addEventListener('click', onClick);

  ScrollTrigger.refresh();
  if (location.hash) scrollToHash(location.hash, true);

  const stop = () => {
    document.removeEventListener('click', onClick);
    ctx.revert();
    for (const { scene } of built.values()) scene.revert?.();
    for (const v of visibility) v.kill();
    if (raf) gsap.ticker.remove(raf);
    lenis?.destroy();
    for (const k of Object.keys(sceneProgress)) delete sceneProgress[k];
    for (const k of Object.keys(sceneRange)) delete sceneRange[k];
    running = null;
  };
  running = { stop, scrollToHash };
  return running;
}

export function stopEngine() {
  running?.stop();
}
