import { expect, test } from '@playwright/test';
import { personal } from '../../content/personal';

test('the prologue loom is a named image and explains nesavu', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('img', { name: /handloom.*ROSHAN/ })).toBeVisible();
  await expect(page.locator('#loom [lang="ta"]')).toHaveText('நெசவு');
});

test('each charm is a named button described by its note', async ({ page }) => {
  await page.goto('/');
  const list = page.getByRole('list', { name: 'Beyond work' });
  for (const c of personal) {
    const btn = list.getByRole('button', { name: c.label, exact: true });
    await expect(btn).toHaveAccessibleDescription(c.note);
  }
});

test('a charm note shows on hover and focus, and Escape dismisses it', async ({
  page,
  isMobile,
}) => {
  test.skip(isMobile, 'hover is a desktop interaction; tap is covered below');
  await page.goto('/');
  const first = personal[0]!;
  const btn = page.getByRole('button', { name: first.label, exact: true });
  const tip = page.getByRole('tooltip').filter({ hasText: first.note });
  await expect(tip).toBeHidden();
  await btn.hover();
  await expect(tip).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(tip).toBeHidden();
  await page.mouse.move(0, 0);
  await btn.focus();
  await expect(tip).toBeVisible();
});

test('tapping a charm toggles its note', async ({ page }) => {
  await page.goto('/');
  const c = personal[2]!;
  const btn = page.getByRole('button', { name: c.label, exact: true });
  const tip = page.getByRole('tooltip').filter({ hasText: c.note });
  await btn.click();
  await expect(btn).toHaveAttribute('aria-expanded', 'true');
  await expect(tip).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(tip).toBeHidden();
});
