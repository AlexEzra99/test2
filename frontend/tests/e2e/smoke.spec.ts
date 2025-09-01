import { test, expect } from '@playwright/test';

test.describe('Smoke Tests', () => {
  test('should load the application', async ({ page }) => {
    // This is a basic smoke test to verify the setup works
    await page.goto('/');
    
    // Check if the page loads
    await expect(page.locator('body')).toBeVisible();
    
    // Check if there's some content on the page
    const hasContent = await page.locator('body').textContent();
    expect(hasContent).toBeTruthy();
  });

  test('should have basic HTML structure', async ({ page }) => {
    await page.goto('/');
    
    // Check for basic HTML elements
    await expect(page.locator('html')).toBeVisible();
    await expect(page.locator('body')).toBeVisible();
  });
});
