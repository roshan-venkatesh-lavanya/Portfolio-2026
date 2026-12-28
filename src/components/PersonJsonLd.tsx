import { identity } from '@/content/identity';
import { siteUrl } from '@/src/lib/site';

/** JSON-LD Person schema. Phase 6 adds the canonical domain once DOMAIN is confirmed. */
export function PersonJsonLd() {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: identity.name,
    jobTitle: 'Machine Learning Engineer',
    url: siteUrl().toString(),
    email: `mailto:${identity.email}`,
    address: { '@type': 'PostalAddress', addressLocality: 'Boston', addressRegion: 'MA' },
    alumniOf: [
      { '@type': 'CollegeOrUniversity', name: 'Northeastern University' },
      { '@type': 'CollegeOrUniversity', name: 'Vellore Institute of Technology' },
    ],
    sameAs: [identity.github, identity.linkedin],
  };
  return (
    <script
      type="application/ld+json"
      // Static, build-time data with no user input.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }}
    />
  );
}
