import { expect, test } from '@playwright/test';

test('review routes are hidden in production builds', async ({ request }) => {
  // Built without SHOW_DESIGN, the design sheet and style frames must 404.
  test.skip(!!process.env.SHOW_DESIGN, 'built with the design routes enabled');
  for (const path of ['/design', '/design/frames/hero']) {
    const res = await request.get(path);
    expect(res.status(), path).toBe(404);
  }
});

test('every scene band and motif is decorative', async ({ page }) => {
  await page.goto('/');
  const bands = page.locator('[data-band]');
  expect(await bands.count()).toBeGreaterThanOrEqual(10);
  for (const band of await bands.all()) {
    await expect(band).toHaveAttribute('aria-hidden', 'true');
  }
  // Motif SVGs without a title must be hidden from assistive tech.
  const exposed = await page.$$eval(
    'main svg:not([aria-hidden="true"])',
    (svgs) =>
      svgs.filter((s) => !s.closest('[aria-hidden="true"]') && !s.querySelector('title')).length,
  );
  expect(exposed).toBe(0);
});

test('the nav emblem links home with a name', async ({ page }) => {
  await page.goto('/colophon');
  const home = page.getByRole('link', { name: /Roshan Venkatesh Lavanya, home/ });
  await expect(home).toBeVisible();
  await expect(home.locator('svg')).toHaveAttribute('aria-hidden', 'true');
});

test('the 404 page shows the Yazhi guardian', async ({ page }) => {
  const res = await page.goto('/no-such-thread');
  expect(res?.status()).toBe(404);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(
    'This thread doesn’t lead anywhere',
  );
  await expect(page.locator('main svg[aria-hidden="true"]')).toHaveCount(1);
});

test('portrait and project media sit inside jharokha frames', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('#about [style*="clip-path"]')).toHaveCount(1);
  expect(await page.locator('#projects [style*="clip-path"]').count()).toBe(4);
});
