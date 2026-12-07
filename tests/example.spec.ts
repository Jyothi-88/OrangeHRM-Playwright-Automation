
import { test, expect } from '@playwright/test';

test('has title', async ({ page }) => {
  await page.goto('https://playwright.dev/', {
    waitUntil: 'domcontentloaded',
    timeout: 60000,
  });

  await expect(page).toHaveTitle(/Playwright/, {
    timeout: 15000,
  });
});

test('open Installation documentation', async ({ page }) => {
  await page.goto('https://playwright.dev/', {
    waitUntil: 'domcontentloaded',
    timeout: 60000,
  });

  await page.getByRole('link', { name: 'Docs' }).click();

  await expect(
    page.getByRole('heading', {
      name: 'Installation',
      exact: true,
    })
  ).toBeVisible({ timeout: 15000 });
});
