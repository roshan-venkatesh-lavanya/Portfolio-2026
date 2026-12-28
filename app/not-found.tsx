import Link from 'next/link';
import { PageShell } from '@/src/components/PageShell';
import styles from './not-found.module.css';

export default function NotFound() {
  return (
    <PageShell>
      <main id="main" tabIndex={-1} className={styles.page} data-tone="light">
        {/* Phase 2 replaces this outline with the original Yazhi guardian line art. */}
        <svg className={styles.guardian} viewBox="0 0 120 140" aria-hidden="true" focusable="false">
          <path
            d="M30 128h64M40 128c-4-20 0-40 12-52-10-6-14-18-10-30 8-14 30-16 40-2 8 12 4 28-8 34 10 10 14 30 10 50M78 46c6 2 10 8 8 14"
            fill="none"
            stroke="var(--terracotta-line)"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        <h1 className={styles.title}>This thread doesn’t lead anywhere</h1>
        <p>
          <Link href="/">Back to the beginning of the saree</Link>
        </p>
      </main>
    </PageShell>
  );
}
