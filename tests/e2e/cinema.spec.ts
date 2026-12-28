import { expect, test, type Page } from '@playwright/test';

// Headless Chromium renders WebGL in software, so ?tier= forces a tier for these tests.
const CINEMA = '/?view=cinema&tier=mid';

const mode = (page: Page) => page.evaluate(() => document.documentElement.dataset.mode);
const pinCount = (page: Page) => page.locator('.pin-spacer').count();

test('software rendering starts in Quick View, with no canvas and no pins', async ({ page }) => {
  await page.goto('/');
  expect(await mode(page)).toBe('quick');
  await page.waitForTimeout(500);
  await expect(page.locator('canvas')).toHaveCount(0);
  expect(await pinCount(page)).toBe(0);
});

test('cinema runs one decorative canvas and pins the loom and hero', async ({ page }) => {
  await page.goto(CINEMA);
  expect(await mode(page)).toBe('cinema');
  await expect(page.locator('[data-canvas-root] canvas')).toHaveCount(1);
  await expect(page.locator('[data-canvas-root]')).toHaveAttribute('aria-hidden', 'true');
  await expect.poll(() => pinCount(page)).toBe(2);
  // Recruiters never wait: the name and role are in the first viewport as HTML.
  const lockup = page.locator('#loom [data-cinema-only]');
  await expect(lockup).toBeInViewport();
  await expect(lockup).toContainText('Roshan Venkatesh Lavanya');
  // The real h1 is still in the DOM, named in full for assistive tech.
  await expect(
    page.getByRole('heading', { level: 1, name: 'Roshan Venkatesh Lavanya' }),
  ).toHaveCount(1);
});

test('the toggle switches modes in place and remembers the choice', async ({ page }) => {
  await page.goto(CINEMA);
  await expect.poll(() => pinCount(page)).toBe(2);
  const toggle = page.locator('[data-quick-toggle]:visible').first();
  if (!(await toggle.isVisible())) await page.getByText('Menu').click();
  await page.locator('[data-quick-toggle]:visible').first().click();
  expect(await mode(page)).toBe('quick');
  await expect(page.locator('canvas')).toHaveCount(0);
  await expect.poll(() => pinCount(page)).toBe(0);
  await page.goto('/');
  expect(await mode(page)).toBe('quick');
  const play = page.locator('[data-quick-toggle]:visible');
  if (!(await play.count())) await page.getByText('Menu').click();
  await expect(page.locator('[data-quick-toggle]:visible').first()).toHaveText('Play the cinema');
});

test('a direct anchor lands on the hero settled and readable', async ({ page }) => {
  await page.goto(`${CINEMA}#hero`);
  await expect.poll(() => pinCount(page)).toBe(2);
  const h1 = page.locator('#hero h1');
  await expect(h1).toBeInViewport();
  await expect(page.locator('#hero [data-reveal]').first()).toBeVisible();
  await expect
    .poll(() =>
      page.evaluate(() =>
        [...document.querySelectorAll<HTMLElement>('#hero .hero-line')].every(
          (l) => !l.style.clipPath || l.style.clipPath.includes(' 0% '),
        ),
      ),
    )
    .toBe(true);
});

test.describe('reduced motion', () => {
  test.use({ reducedMotion: 'reduce' });

  test('defaults to Quick View', async ({ page }) => {
    await page.goto('/?tier=high');
    expect(await mode(page)).toBe('quick');
  });

  test('cinema on request has no pins and settled text', async ({ page }) => {
    await page.goto(CINEMA);
    expect(await mode(page)).toBe('cinema');
    await page.waitForTimeout(1500);
    expect(await pinCount(page)).toBe(0);
    await page.locator('#hero').scrollIntoViewIfNeeded();
    await expect(page.locator('#hero [data-reveal]').first()).toBeVisible();
  });
});

test('the low tier gets fallback frames instead of the canvas', async ({ page }) => {
  await page.goto('/?view=cinema&tier=low');
  await page.waitForTimeout(1500);
  await expect(page.locator('canvas')).toHaveCount(0);
  const bg = await page.locator('#hero').evaluate((el) => getComputedStyle(el).backgroundImage);
  expect(bg).toContain('/fallback/hero-');
});

test('the progress thread fills and the nav hides on scroll down', async ({ page, isMobile }) => {
  await page.goto('/?view=quick', { waitUntil: 'networkidle' });
  const thread = page.locator('[data-progress-thread]');
  const progress = () => thread.evaluate((el) => Number(el.style.getPropertyValue('--progress')));
  expect(await progress()).toBeLessThan(0.05);
  if (isMobile) await page.evaluate(() => window.scrollBy(0, 1500));
  else await page.mouse.wheel(0, 1500);
  await expect.poll(progress).toBeGreaterThan(0.05);
  await expect(page.locator('[data-nav]')).toHaveAttribute('data-hidden', '');
  await page.evaluate(() => window.scrollBy(0, -300));
  await expect(page.locator('[data-nav]')).not.toHaveAttribute('data-hidden', '');
});
