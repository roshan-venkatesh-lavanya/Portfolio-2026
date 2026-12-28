import type { MetadataRoute } from 'next';
import { caseStudySlugs } from '@/content/projects';
import { siteUrl } from '@/src/lib/site';

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteUrl();
  return [
    { url: new URL('/', base).toString(), priority: 1 },
    ...caseStudySlugs.map((s) => ({ url: new URL(`/work/${s}`, base).toString(), priority: 0.8 })),
    { url: new URL('/colophon', base).toString(), priority: 0.3 },
  ];
}
