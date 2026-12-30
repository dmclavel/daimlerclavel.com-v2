import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

test.describe('without JavaScript', () => {
  test.use({ javaScriptEnabled: false });

  test('shows a fixed quote and no controls', async ({ page }) => {
    await page.goto('/');

    await expect(page.getByRole('region', { name: 'EUR/USD' })).toContainText(
      '1.08421'
    );
    await expect(page.getByText('In two business days')).toBeVisible();
    await expect(page.getByRole('button')).toHaveCount(0);
  });
});

test('can be paused with the keyboard', async ({ page }) => {
  await page.goto('/');

  await page.getByRole('button', { name: 'Pause' }).focus();
  await page.keyboard.press('Enter');

  await expect(page.getByRole('status')).toHaveText(/^Paused\. Sell 1\.08/);
  await expect(page.getByRole('button', { name: 'Resume' })).toBeFocused();
});

test('starts paused with reduced motion', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');

  await expect(page.getByRole('button', { name: 'Resume' })).toBeVisible();
});

for (const [language, name] of [
  ['it', 'Italiano'],
  ['ja', '日本語'],
  ['ar', 'العربية'],
] as const) {
  test(`fits a small screen and passes axe in ${language}`, async ({
    page,
  }) => {
    await page.setViewportSize({ width: 360, height: 800 });
    await page.goto('/');
    await page.getByRole('radio', { name }).check();

    const pageWidth = await page.evaluate(
      () => document.documentElement.scrollWidth
    );
    const { violations } = await new AxeBuilder({ page }).analyze();

    expect(pageWidth).toBeLessThanOrEqual(360);
    expect(violations).toEqual([]);
  });
}

test('puts the sell price on the right in Arabic', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('radio', { name: 'العربية' }).check();

  const sell = await page.getByText('بيع').boundingBox();
  const buy = await page.getByText('شراء').boundingBox();

  expect(sell?.x).toBeGreaterThan(buy?.x ?? Infinity);
});
