/**
 * Base URL for metadata. DOMAIN is still TODO-CONFIRM, so previews use the
 * Vercel-provided URL and local builds use localhost.
 */
export function siteUrl(): URL {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL;
  if (explicit) return new URL(explicit);
  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL ?? process.env.VERCEL_URL;
  if (vercel) return new URL(`https://${vercel}`);
  return new URL('http://localhost:3000');
}

export const SITE_TITLE = 'Roshan Venkatesh Lavanya · Machine Learning Engineer';
export const SITE_DESCRIPTION =
  'ML engineer and Northeastern MS CS student who builds AI systems, evaluates them, and finds out exactly why they fail.';
