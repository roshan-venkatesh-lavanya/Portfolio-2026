import Link from 'next/link';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { caseStudySlugs, projectBySlug, type CaseStudySlug } from '@/content/projects';
import { Rich, richToPlain } from '@/src/components/Rich';
import { PageShell } from '@/src/components/PageShell';
import styles from './page.module.css';

type Params = { params: Promise<{ slug: string }> };

function isCaseStudy(slug: string): slug is CaseStudySlug {
  return (caseStudySlugs as readonly string[]).includes(slug);
}

export function generateStaticParams() {
  return caseStudySlugs.map((slug) => ({ slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const p = projectBySlug(slug);
  if (!p) return {};
  const title = p.subtitle ? `${p.title}: ${p.subtitle}` : p.title;
  return { title, description: richToPlain(p.summary) };
}

export default async function CaseStudy({ params }: Params) {
  const { slug } = await params;
  if (!isCaseStudy(slug)) notFound();
  const p = projectBySlug(slug)!;
  const { default: Body } = (await import(`@/content/work/${slug}.mdx`)) as {
    default: React.ComponentType;
  };
  return (
    <PageShell>
      <main id="main" tabIndex={-1} className={styles.page} data-tone="light">
        <article className={styles.article}>
          <p className={styles.back}>
            <Link href="/#work">Back to all work</Link>
          </p>
          <p className={styles.meta}>{p.tags}</p>
          <h1 className={styles.title}>
            {p.title}
            {p.subtitle ? <span className={styles.sub}>{p.subtitle}</span> : null}
          </h1>
          <p className={styles.summary}>
            <Rich text={p.summary} />
          </p>
          <div className={styles.body}>
            <Body />
          </div>
        </article>
      </main>
    </PageShell>
  );
}
