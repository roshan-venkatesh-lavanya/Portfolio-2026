import { globSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { achievements } from '@/content/achievements';
import { captions, captionText } from '@/content/captions';
import { roles } from '@/content/experience';
import { identity } from '@/content/identity';
import { caseStudySlugs, featured, flagship, lab } from '@/content/projects';
import { PIN_BUDGET, scenes } from '@/content/scenes';
import { crossings, threads } from '@/content/skills';
import { todos } from '@/content/todos';
import { placeholderUsage, renderContentTodo } from '@/src/lib/content-todo';

// public/gpu-benchmarks is detect-gpu's data, copied at build time; its long digit runs are scores.
const sourceFiles = globSync('{app,content,src,public}/**/*.{ts,tsx,mdx,css,txt,json,svg}', {
  exclude: (f) => f.includes('gpu-benchmarks'),
});

describe('content model', () => {
  it('uses only placeholders that exist in the registry', () => {
    const unknown = [...placeholderUsage().keys()].filter((id) => !Object.hasOwn(todos, id));
    expect(unknown).toEqual([]);
  });

  it('keeps CONTENT_TODO.md in sync with the registry', () => {
    const md = readFileSync(new URL('../../CONTENT_TODO.md', import.meta.url), 'utf8');
    expect(md).toBe(renderContentTodo());
  });

  it('never contains a phone number', () => {
    const phone = /(\+?1[\s.-]?)?\(?\d{3}\)?[\s.-]\d{3}[\s.-]\d{4}/;
    const hits = sourceFiles.filter((f) => phone.test(readFileSync(f, 'utf8')));
    expect(hits).toEqual([]);
  });

  it('leaves out the deliberately excluded material', () => {
    const banned = [
      /Executive Diploma/i,
      /Stakeholder Collaboration/i,
      /Business Process Improvement/i,
    ];
    for (const f of sourceFiles) {
      const text = readFileSync(f, 'utf8');
      for (const b of banned) expect(text, `${f} contains ${b}`).not.toMatch(b);
    }
  });

  it('has the identity fields from the requirements document', () => {
    expect(identity.name).toBe('Roshan Venkatesh Lavanya');
    expect(identity.identityLine).toBe(
      'ML engineer who builds AI systems and then finds out exactly why they fail.',
    );
    expect(identity.email).toBe('roshan.venla@gmail.com');
  });

  it('has six skill threads and seven crossings', () => {
    expect(threads.map((t) => t.color)).toEqual([
      'madder-red',
      'indigo',
      'haldi',
      'peacock-teal',
      'rani-pink',
      'paithani-green',
    ]);
    expect(crossings).toHaveLength(7);
  });

  it('orders the projects as specified', () => {
    expect(flagship.slug).toBe('a-craddle');
    expect(featured.map((p) => p.slug)).toEqual([
      'network-traffic',
      'atypical',
      'kambaz',
      'aws-cicd',
    ]);
    expect(featured.map((p) => p.motif)).toEqual(['diamond', 'flame', 'chevron', 'lozenge']);
    expect(lab).toHaveLength(3);
    expect(caseStudySlugs).toHaveLength(5);
  });

  it('lists experience newest first and five achievements', () => {
    expect(roles.map((r) => r.id)).toEqual(['lendbuzz', 'pantech', 'sparks']);
    expect(achievements).toHaveLength(5);
    expect(achievements[0]!.metric).toBe('Top 10 of 3,400+');
    expect(achievements.find((a) => a.id === 'deloitte')!.detail).toMatch(/simulation/i);
  });

  it('gives every scene the approved caption', () => {
    expect(captionText(captions.hero!)).toBe(
      'KANCHIPURAM SILK · Tamil Nadu · mulberry silk and zari; body and border woven separately and interlocked (korvai)',
    );
    for (const s of scenes) expect(captions[s.id], s.id).toBeDefined();
  });

  it('keeps pinned scroll inside the budget', () => {
    const desktop = scenes.reduce((n, s) => n + s.pin.desktop, 0);
    const mobile = scenes.reduce((n, s) => n + s.pin.mobile, 0);
    expect(desktop).toBe(1550);
    expect(mobile).toBe(610);
    expect(desktop).toBeLessThanOrEqual(PIN_BUDGET.desktop);
    expect(mobile).toBeLessThanOrEqual(PIN_BUDGET.mobile);
  });

  it('keeps the home anchors from the requirements document', () => {
    const anchors = new Set(scenes.map((s) => s.anchor));
    for (const a of [
      'loom',
      'hero',
      'about',
      'skills',
      'work',
      'experience',
      'achievements',
      'education',
      'lab',
      'contact',
    ]) {
      expect(anchors.has(a), a).toBe(true);
    }
  });
});
