import { test, expect } from '@playwright/test';

test.describe('Playwright Documentation Tests', () => {

  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  // TC01 - Verify homepage title
  test('TC01 - Verify homepage title', async ({ page }) => {
    await expect(page).toHaveTitle(/Playwright/);
  });

  // TC02 - Verify Get started navigation
  test('TC02 - Verify Get started navigation', async ({ page }) => {
    await page.getByRole('link', {
      name: 'Get started',
      exact: true
    }).click();

    await expect(page).toHaveURL(/\/docs\/intro/);
  });

  // TC03 - Verify Installation heading
  test('TC03 - Verify Installation heading', async ({ page }) => {
    await page.getByRole('link', {
      name: 'Get started',
      exact: true
    }).click();

    await expect(
      page.getByRole('heading', {
        name: 'Installation',
        exact: true
      })
    ).toBeVisible();
  });

  // TC04 - Verify search functionality
  test('TC04 - Verify search functionality', async ({ page }) => {
    await page.getByRole('button', {
      name: 'Search'
    }).click();

    await page.getByRole('searchbox', {
      name: 'Search'
    }).fill('locators');

    await expect(
      page.getByRole('option', {
        name: 'Locators',
        exact: true
      })
    ).toBeVisible();
  });
});
