/**
 * The design sheet and style frames are review tools, not part of the public
 * site. They render in development, on Vercel preview deployments, or when
 * SHOW_DESIGN=1 is set at build time; production returns 404.
 */
export const showDesign =
  process.env.NODE_ENV !== 'production' ||
  process.env.VERCEL_ENV === 'preview' ||
  process.env.SHOW_DESIGN === '1';
