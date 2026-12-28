import type { Metadata, Viewport } from 'next';
import { MODE_SCRIPT } from '@/src/motion/mode';
import { SITE_DESCRIPTION, SITE_TITLE, siteUrl } from '@/src/lib/site';
import { bodoni, manrope, plexMono } from './fonts';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: siteUrl(),
  title: { default: SITE_TITLE, template: '%s · Roshan Venkatesh Lavanya' },
  description: SITE_DESCRIPTION,
  authors: [{ name: 'Roshan Venkatesh Lavanya' }],
  openGraph: {
    type: 'website',
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    siteName: 'Roshan Venkatesh Lavanya',
  },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: '#16110F',
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      data-mode="quick"
      // The head script below may switch data-mode before paint.
      suppressHydrationWarning
      className={`${bodoni.variable} ${manrope.variable} ${plexMono.variable}`}
    >
      <head>
        {/* Chooses Quick View or cinema before first paint, so nothing shifts after load. */}
        <script dangerouslySetInnerHTML={{ __html: MODE_SCRIPT }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
