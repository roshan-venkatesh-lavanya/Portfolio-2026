import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

const ROUTES = [
  '/',
  '/work/a-craddle',
  '/work/network-traffic',
  '/work/atypical',
  '/work/kambaz',
  '/work/aws-cicd',
  '/colophon',
  '/resume',
  '/missing-page',
];

for (const route of ROUTES) {
  test(`axe: no serious or critical issues on ${route}`, async ({ page }) => {
    await page.goto(route);
    const results = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'])
      .analyze();
    const blocking = results.violations.filter(
      (v) => v.impact === 'serious' || v.impact === 'critical',
    );
    expect(
      blocking.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(' ')).join(', ')}`),
    ).toEqual([]);
  });
}

test('skip link moves focus to main', async ({ page, isMobile }) => {
  test.skip(isMobile, 'keyboard flow checked on desktop');
  await page.goto('/');
  await page.keyboard.press('Tab');
  const skip = page.getByRole('link', { name: 'Skip to main content' });
  await expect(skip).toBeFocused();
  await expect(skip).toBeInViewport();
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(/#main$/);
});

test('progress thread knots are keyboard reachable', async ({ page, isMobile }) => {
  test.skip(isMobile, 'desktop thread');
  await page.goto('/');
  const thread = page.getByRole('navigation', { name: 'Scenes' });
  const links = thread.getByRole('link');
  await expect(links).toHaveCount(11);
  await links.nth(3).focus();
  await expect(links.nth(3)).toBeFocused();
  await expect(links.nth(3)).toHaveAccessibleName('Skills');
});
