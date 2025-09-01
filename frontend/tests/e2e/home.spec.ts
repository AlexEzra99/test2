import { test, expect } from '@playwright/test';
import { selectors } from './utils/test-config';

test.describe('Home Page', () => {
  test('should load home page successfully', async ({ page }) => {
    await page.goto('/');
    
    // Check if the page title is correct
    await expect(page).toHaveTitle(/TodoApp/);
    
    // Check if the page loads without errors
    await expect(page.locator(selectors.common.body)).toBeVisible();
  });

  test('should display welcome message', async ({ page }) => {
    await page.goto('/');
    
    // Check if there's a welcome message or main content
    const mainContent = page.locator('main, .main, #app');
    await expect(mainContent).toBeVisible();
  });

  test('should be responsive', async ({ page }) => {
    // Test mobile viewport
    await page.setViewportSize({ width: 375, height: 667 });
    await page.goto('/');
    
    // Verify page is still functional on mobile
    await expect(page.locator(selectors.common.body)).toBeVisible();
    
    // Test desktop viewport
    await page.setViewportSize({ width: 1920, height: 1080 });
    await page.goto('/');
    
    // Verify page is still functional on desktop
    await expect(page.locator(selectors.common.body)).toBeVisible();
  });
});
