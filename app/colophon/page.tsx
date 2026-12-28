import type { Metadata } from 'next';
import { captions } from '@/content/captions';
import { scenes } from '@/content/scenes';
import { identity } from '@/content/identity';
import { Caption } from '@/src/components/Caption';
import { PageShell } from '@/src/components/PageShell';
import styles from '../work/[slug]/page.module.css';
import own from './page.module.css';

export const metadata: Metadata = {
  title: 'Colophon',
  description:
    'Credits for the textiles, typefaces, tools and assets behind Roshan Venkatesh Lavanya’s portfolio.',
};

export default function Colophon() {
  return (
    <PageShell>
      <main id="main" tabIndex={-1} className={styles.page} data-tone="light">
        <article className={styles.article}>
          <h1 className={styles.title}>Colophon</h1>
          <p className={styles.summary}>
            This site is one saree unrolled by scrolling. Each section borrows the technique of an
            Indian textile.
          </p>

          <div className={styles.body}>
            <h2>Textiles</h2>
            <ol className={own.textiles}>
              {scenes
                .filter((s) => captions[s.id])
                .map((s) => (
                  <li key={s.id}>
                    <Caption parts={captions[s.id]!} />
                  </li>
                ))}
            </ol>
            <p>
              Thank you to the weaving, dyeing and printing communities of Kanchipuram,
              Srikalahasti, Machilipatnam, Kashmir, Patan, Pochampally, Odisha, Rajasthan, Gujarat,
              Bengal and Paithan, whose craft these pages celebrate. Every motif on this site is an
              original drawing inspired by these traditions; none is traced or copied from an
              existing work.
            </p>

            <h2>Typefaces</h2>
            <ul>
              <li>Bodoni Moda, for display, by Owen Earl. SIL Open Font License 1.1.</li>
              <li>Manrope, for body text, by Mikhail Sharanda. SIL Open Font License 1.1.</li>
              <li>IBM Plex Mono, for captions and metrics, by IBM. SIL Open Font License 1.1.</li>
            </ul>
            <p>All fonts are self-hosted as Latin subsets.</p>

            <h2>Built with</h2>
            <ul>
              <li>Next.js and React, statically generated, written in TypeScript.</li>
              <li>CSS Modules and design tokens defined once as CSS custom properties.</li>
              <li>Lucide icons.</li>
              <li>Vitest, Playwright, axe-core and Lighthouse CI.</li>
            </ul>

            <h2>Assets and licences</h2>
            <p>
              Every shipped asset is original line art, procedurally generated shader output,
              Roshan’s own photography, or licensed material. The full record lives in{' '}
              <a href={`${identity.sourceCode}/blob/main/assets/LICENSES.md`}>assets/LICENSES.md</a>
              .
            </p>
          </div>
        </article>
      </main>
    </PageShell>
  );
}
