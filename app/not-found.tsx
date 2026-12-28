import Link from 'next/link';
import { GeometryMotif } from '@/src/components/Motif/GeometryMotif';
import { yazhi } from '@/src/components/Motif/yazhi.geometry';
import { PageShell } from '@/src/components/PageShell';
import styles from './not-found.module.css';

export default function NotFound() {
  return (
    <PageShell>
      <main id="main" tabIndex={-1} className={styles.page} data-tone="light">
        <GeometryMotif geometry={yazhi} className={styles.guardian} />
        <h1 className={styles.title}>This thread doesn’t lead anywhere</h1>
        <p>
          <Link href="/">Back to the beginning of the saree</Link>
        </p>
      </main>
    </PageShell>
  );
}
