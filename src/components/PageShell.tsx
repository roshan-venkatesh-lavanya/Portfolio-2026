import { SiteMotion } from '@/src/motion/SiteMotion';
import { Nav } from './Nav';
import { SiteFooter } from './SiteFooter';

/**
 * Shared page chrome: skip links first in the focus order, then the nav bar,
 * the page body and the footer. Only the home page offers "Skip to work",
 * because only it has a #work target.
 */
export function PageShell({
  children,
  skipToWork = false,
}: {
  children: React.ReactNode;
  skipToWork?: boolean;
}) {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to main content
      </a>
      {skipToWork ? (
        <a className="skip-link" href="#work">
          Skip to work
        </a>
      ) : null}
      <Nav />
      {children}
      <SiteFooter />
      <SiteMotion />
    </>
  );
}
