import { test, expect } from '@playwright/test';
import { selectors } from './utils/test-config';
import { setupAuthenticatedTest, teardownAuthenticatedTest } from './utils/test-helpers';

test.describe('Navigation', () => {  
  test('should navigate between pages', async ({ page }) => {
    // Start at home page
    await page.goto('/');
    await expect(page).toHaveURL(/.*\/$/);
    
    // Navigate to auth page
    await page.goto('/auth');
    await expect(page).toHaveURL(/.*\/auth/);
    
    // Navigate to todo page
    await page.goto('/todo');
    await expect(page).toHaveURL(/.*\/auth/); // Should redirect to auth when not authenticated
    
    // Go back to home
    await page.goto('/');
    await expect(page).toHaveURL(/.*\/$/);
  });

  test('should handle direct URL access', async ({ page }) => {
    // Test direct access to each route
    const routes = ['/', '/todo'];
    await setupAuthenticatedTest(page);
    for (const route of routes) {
      await page.goto(route);
      await expect(page).toHaveURL(new RegExp(`.*${route.replace('/', '\\/')}`));
      await expect(page.locator(selectors.common.body)).toBeVisible();
    }
    await teardownAuthenticatedTest(page);
  });

  test('should handle 404 for invalid routes', async ({ page }) => {
    // Test invalid route
    await page.goto('/invalid-route');
    
    // Should show 404 or not-found page
    const notFoundContent = page.locator('.not-found, [data-testid="not-found"], h1:has-text("404"), h1:has-text("Not Found")');
    await expect(notFoundContent.first()).toBeVisible();
  });

  test('should maintain state during navigation', async ({ page }) => {
    // This test might need adjustment based on your app's state management
    await page.goto('/');
    
    // Navigate away and back
    await page.goto('/auth');
    await page.goto('/');
    
    // Page should still be functional
    await expect(page.locator(selectors.common.body)).toBeVisible();
  });


  test('should navigate authenticated routes when logged in', async ({ page }) => {
    // Setup authentication
    await setupAuthenticatedTest(page);
    
    // Now should be able to access todo page
    await page.goto('/todo');
    await expect(page).toHaveURL(/.*\/todo/);
    
    // Navigate back to home
    await page.goto('/');
    await expect(page).toHaveURL(/.*\/$/);
    
    // Navigate to auth (should redirect if already authenticated)
    await page.goto('/auth');
    // This might redirect to todo or home depending on your app's behavior
    
    // Cleanup
    await teardownAuthenticatedTest(page);
  });

  test('should access protected routes after login', async ({ page }) => {
    // Setup authentication
    await setupAuthenticatedTest(page);
    
    await page.goto('/todo');
    await expect(page).toHaveURL(/.*\/todo/);
    
    // Verify we can see todo content
    await expect(page.locator(selectors.common.body)).toBeVisible();
    
    // Cleanup
    await teardownAuthenticatedTest(page);
  });
});
