import { test, expect } from '@playwright/test';
import { selectors, timeouts, defaultUser } from './utils/test-config';

test.describe('Authentication Page', () => {
  test('should load auth page successfully', async ({ page }) => {
    await page.goto('/auth');
    
    // Check if the page loads without errors
    await expect(page.locator(selectors.common.body)).toBeVisible();
    
    // Check if we're on the auth page
    await expect(page).toHaveURL(/.*\/auth/);
  });

  test('should display login form', async ({ page }) => {
    await page.goto('/auth');
    
    // Look for common form elements
    const hasForm = await page.locator(selectors.common.form).count() > 0;
    expect(hasForm).toBeTruthy();
    
    // Check for input fields (username/email and password)
    const hasInputs = await page.locator('input[type="text"], input[type="email"], input[name="username"], input[name="email"]').count() >= 2;
    expect(hasInputs).toBeTruthy();
  });

  test('should have submit button', async ({ page }) => {
    await page.goto('/auth');
    
    // Check for submit button
    const submitButton = page.locator(selectors.auth.submitButton);
    await expect(submitButton).toBeVisible();
  });

  test('should handle form submission with default user', async ({ page }) => {
    await page.goto('/auth');
    
    // Fill in form fields with default user credentials
    const usernameInput = page.locator('input[type="text"], input[type="email"], input[name="username"], input[name="email"]').first();
    const passwordInput = page.locator('input[type="password"], input[name="password"]').first();
    
    if (await usernameInput.count() > 0 && await passwordInput.count() > 0) {
      await usernameInput.fill(defaultUser.email);
      await passwordInput.fill(defaultUser.password);
      
      // Submit the form
      const submitButton = page.locator(selectors.auth.submitButton);
      await submitButton.click();
      
      // Wait for some response (this might need adjustment based on your app's behavior)
      await page.waitForTimeout(timeouts.short);
    }
  });

  test('should be accessible', async ({ page }) => {
    await page.goto('/auth');
    
    // Check for proper heading structure
    const headings = page.locator(selectors.common.headings);
    await expect(headings.first()).toBeVisible();
    
    // Check for proper form labels
    const hasLabels = await page.locator('label, [aria-label], [aria-labelledby]').count() > 0;
    expect(hasLabels).toBeTruthy();
  });
});
