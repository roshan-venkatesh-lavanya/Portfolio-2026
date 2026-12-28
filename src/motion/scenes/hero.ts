import type { SceneBuilder } from './types';

/**
 * Scene 1, Kanchipuram, in the DOM layer. The canvas carries the camera
 * (macro zari, dolly back and crane up, then the fold). Here:
 * 0–55%   the text waits off screen while the border is revealed;
 * 55–75%  the name is woven in line by line behind a crossing gold weft (the
 *         real h1, revealed with a clip mask; screen readers get it whole);
 * 66–80%  the role line, identity line, calls to action and charms rise;
 * 86–100% with the canvas, the text lifts away as the silk folds to reveal
 *         the cream cotton of Scene 2.
 */
export const buildHero: SceneBuilder = (section, { gsap, SplitText, canvas }) => {
  const tl = gsap.timeline({ paused: true, defaults: { ease: 'power2.inOut' } });
  tl.to({}, { duration: 1 }, 0);
  const h1 = section.querySelector<HTMLElement>('h1');
  const weft = section.querySelector<HTMLElement>('[data-weft]');
  const rise = [...section.querySelectorAll<HTMLElement>('[data-reveal], [data-caption]')];
  if (!h1) return { timeline: tl, settle: 0.78 };

  // The gold is painted by background-clip: text, so it must sit on each line
  // for the line's clip mask to hide it.
  const metallic = h1.classList.contains('zari-text');
  const split = SplitText.create(h1, {
    type: 'lines',
    linesClass: metallic ? 'hero-line zari-text' : 'hero-line',
    aria: 'auto',
  });
  if (metallic) h1.classList.remove('zari-text');
  const lines = split.lines as HTMLElement[];

  tl.set(lines, { clipPath: 'inset(-10% 100% -10% 0)' }, 0);
  tl.set(rise, { autoAlpha: 0, y: 24 }, 0);

  const start = 0.55;
  const each = 0.2 / Math.max(1, lines.length);
  lines.forEach((line, i) => {
    const at = start + i * each;
    tl.to(line, { clipPath: 'inset(-10% 0% -10% 0)', duration: each, ease: 'none' }, at);
    if (weft) {
      tl.set(weft, { top: line.offsetTop, height: line.offsetHeight, autoAlpha: 1 }, at);
      tl.fromTo(
        weft,
        { x: 0 },
        { x: () => line.scrollWidth, duration: each, ease: 'none', immediateRender: false },
        at,
      );
    }
  });
  if (weft) tl.to(weft, { autoAlpha: 0, duration: 0.02 }, start + 0.2);
  tl.to(rise, { autoAlpha: 1, y: 0, duration: 0.08, stagger: 0.015, ease: 'power2.out' }, 0.66);

  if (canvas) {
    tl.to([h1, ...rise], { autoAlpha: 0, y: -40, duration: 0.1, stagger: 0.01 }, 0.86);
  }

  return {
    timeline: tl,
    settle: 0.82,
    revert: () => {
      split.revert();
      if (metallic) h1.classList.add('zari-text');
    },
  };
};
