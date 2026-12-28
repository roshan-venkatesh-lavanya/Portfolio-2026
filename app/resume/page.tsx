import Link from 'next/link';
import type { Metadata } from 'next';
import { identity } from '@/content/identity';
import { PageShell } from '@/src/components/PageShell';
import { TodoBlock } from '@/src/components/TodoMark';
import styles from '../work/[slug]/page.module.css';

export const metadata: Metadata = {
  title: 'Résumé',
  description: 'Résumé of Roshan Venkatesh Lavanya, Machine Learning Engineer.',
  robots: { index: false },
};

/** Stand-in until a public résumé PDF without the phone number is supplied (RESUME_PDF). */
export default function Resume() {
  return (
    <PageShell>
      <main id="main" tabIndex={-1} className={styles.page} data-tone="light">
        <article className={styles.article}>
          <h1 className={styles.title}>Résumé</h1>
          <TodoBlock id="RESUME_PDF" />
          <p>
            In the meantime, everything on the résumé is on the <Link href="/">home page</Link>, and
            you can reach Roshan at <a href={`mailto:${identity.email}`}>{identity.email}</a>.
          </p>
        </article>
      </main>
    </PageShell>
  );
}
