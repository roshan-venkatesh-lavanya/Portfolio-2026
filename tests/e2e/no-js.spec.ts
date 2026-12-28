import { expect, test } from '@playwright/test';
import { achievements } from '../../content/achievements';
import { roles } from '../../content/experience';
import { identity } from '../../content/identity';
import { featured, flagship, lab, research } from '../../content/projects';
import { scenes } from '../../content/scenes';
import { threads } from '../../content/skills';

test.use({ javaScriptEnabled: false });

test('home is complete without JavaScript', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('h1')).toHaveCount(1);
  await expect(page.locator('h1')).toHaveText(identity.name);
  const hero = page.locator('#hero');
  await expect(hero.getByText(identity.roleLine)).toBeVisible();
  await expect(hero.getByText(identity.identityLine)).toBeVisible();

  for (const s of scenes) {
    await expect(page.locator(`#${s.anchor}`), s.anchor).toHaveCount(1);
  }

  const expected = [
    flagship.title,
    ...featured.map((p) => p.title),
    research.title,
    ...lab.map((p) => p.title),
    ...roles.map((r) => r.org),
    ...threads.map((t) => t.label),
    ...achievements.map((a) => a.title),
    identity.contactHeadline,
  ];
  for (const text of expected) {
    await expect(page.getByText(text).filter({ visible: true }).first(), text).toBeVisible();
  }

  // Résumé reachable from nav, hero and contact.
  expect(await page.locator(`a[href="${identity.resume.href}"]`).count()).toBeGreaterThanOrEqual(3);
  // The phone number never appears.
  expect(await page.content()).not.toMatch(/\d{3}\)?[\s.-]\d{3}[\s.-]\d{4}/);
  // No canvas in Quick View.
  await expect(page.locator('canvas')).toHaveCount(0);
});

test('TODO-CONFIRM placeholders are visible', async ({ page }) => {
  await page.goto('/');
  const marks = page.locator('[data-todo]');
  expect(await marks.count()).toBeGreaterThan(5);
  await expect(marks.first()).toBeVisible();
});

test('visiting an anchor directly lands on its scene', async ({ browser }) => {
  for (const anchor of ['skills', 'work', 'experience', 'contact']) {
    const ctx = await browser.newContext({ javaScriptEnabled: false });
    const page = await ctx.newPage();
    await page.goto(`/#${anchor}`);
    await expect(page.locator(`#${anchor}`), anchor).toBeInViewport();
    await ctx.close();
  }
});

test('case studies render from MDX', async ({ page }) => {
  for (const slug of ['a-craddle', 'network-traffic', 'atypical', 'kambaz', 'aws-cicd']) {
    await page.goto(`/work/${slug}`);
    await expect(page.locator('h1')).toHaveCount(1);
    for (const h of [
      'Problem',
      'My role',
      'Approach',
      'Stack',
      'Results',
      'Why it failed and what fixed it',
      'Links',
      'Media',
    ]) {
      await expect(page.getByRole('heading', { level: 2, name: h }), `${slug}: ${h}`).toBeVisible();
    }
  }
});

test('colophon, résumé stand-in and 404', async ({ page }) => {
  await page.goto('/colophon');
  await expect(page.getByRole('heading', { level: 1, name: 'Colophon' })).toBeVisible();
  await expect(page.getByText('PAITHANI', { exact: true })).toBeVisible();

  await page.goto('/resume');
  await expect(page.locator('[data-todo="RESUME_PDF"]')).toBeVisible();

  const res = await page.goto('/this-thread-is-missing');
  expect(res?.status()).toBe(404);
  await expect(page.getByText('This thread doesn’t lead anywhere')).toBeVisible();
});

test('mobile menu works without JavaScript', async ({ page, isMobile }) => {
  test.skip(!isMobile, 'mobile only');
  await page.goto('/');
  await page.getByText('Menu', { exact: true }).click();
  const sheet = page.getByRole('navigation', { name: 'Sections' });
  await expect(sheet).toBeVisible();
  await sheet.getByRole('link', { name: /Achievements/ }).click();
  await expect(page).toHaveURL(/#achievements$/);
});
