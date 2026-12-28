import { colors } from '@/src/styles/tokens';
import type { SceneBuilder } from './types';

/**
 * Scene 0, the nesavu prologue, in the DOM layer (the handloom SVG):
 * 0–15%   the loom at rest; the name lockup waits at the bottom.
 * 15–40%  the front card's holes light gold one by one; the cords carry the
 *         pattern down to the heddles; the card chain advances.
 * 40–70%  the camera pushes in on the shed while the shuttle crosses and the
 *         tech border weaves itself behind it.
 * 70–100% the drawing hands over to the canvas weave and the gold thread pull
 *         (or, without the canvas, holds on the woven cloth).
 */
export const buildLoom: SceneBuilder = (section, { gsap, portrait, canvas }) => {
  const q = <T extends Element>(sel: string) => section.querySelector<T>(sel);
  const svg = q<SVGSVGElement>('svg[data-loom]');
  const tl = gsap.timeline({ paused: true, defaults: { ease: 'power2.inOut' } });
  tl.to({}, { duration: 1 }, 0);
  if (!svg) return { timeline: tl, settle: 0 };

  const holes = [...svg.querySelectorAll<SVGRectElement>('[data-l="hole"]')];
  const cords = svg.querySelector('[data-l="cords"]');
  const chain = svg.querySelector('[data-l="chain"]');
  const shuttle = svg.querySelector<SVGGElement>('[data-l="shuttle"]');
  const weft = svg.querySelector<SVGLineElement>('[data-l="weft"]');
  const reveal = svg.querySelector<SVGRectElement>('[data-l="reveal"]');
  const words = [q('[data-l="line"]'), q('[data-l="nesavu"]')].filter(Boolean);
  const lockup = q('[data-cinema-only]');
  const caption = q('[data-caption]');

  // Weft and border follow the shuttle.
  const START = -160;
  const END = 1220;
  const sync = () => {
    const x = Number(gsap.getProperty(shuttle, 'x'));
    weft?.setAttribute('x2', String(Math.max(48, x)));
    reveal?.setAttribute('width', String(Math.max(0, x)));
  };
  tl.set(shuttle, { x: START, y: 262 }, 0);
  tl.call(sync, [], 0);

  if (lockup) tl.to(lockup, { autoAlpha: 0, y: -16, duration: 0.08 }, 0.12);

  // Holes light up in reading order (letter by letter).
  tl.to(
    holes,
    {
      attr: { fill: colors.zariGold },
      duration: 0.02,
      stagger: { each: 0.2 / Math.max(1, holes.length), from: 'start' },
      ease: 'none',
    },
    0.15,
  );
  if (cords)
    tl.to(cords, { attr: { stroke: colors.zariGold }, opacity: 0.75, duration: 0.15 }, 0.25);
  if (chain) tl.to(chain, { x: -36, duration: 0.25 }, 0.15);

  // Push-in on the shed and cloth.
  tl.to(svg, { scale: portrait ? 1.9 : 2.5, duration: 0.3 }, 0.4);
  tl.to(words, { autoAlpha: 0, y: -24, duration: 0.1, stagger: 0.02 }, 0.45);
  if (caption) tl.to(caption, { autoAlpha: 0, duration: 0.08 }, 0.45);
  tl.fromTo(
    shuttle,
    { x: START },
    { x: END, duration: 0.3, ease: 'power1.inOut', onUpdate: sync },
    0.4,
  );

  if (canvas) tl.to(svg, { autoAlpha: 0, duration: 0.12 }, 0.72);

  return { timeline: tl, settle: 0 };
};
