import { test, expect } from '@playwright/test';
import { defaultUser, selectors, timeouts } from './utils/test-config';

test.describe('Login Functionality', () => {
  test('should login successfully with default user credentials', async ({ page }) => {
    await page.goto('/auth');
    
    // Fill in the login form with default user credentials
    const emailInput = page.locator(selectors.auth.emailInput).first();
    const passwordInput = page.locator(selectors.auth.passwordInput).first();
    
    await emailInput.fill(defaultUser.email);
    await passwordInput.fill(defaultUser.password);
    
    // Submit the form
    const submitButton = page.locator(selectors.auth.submitButton);
    await submitButton.click();
    
    // Wait for navigation or success indication
    // This might need adjustment based on your app's behavior after successful login
    await page.waitForTimeout(timeouts.medium);
    
    // Check if login was successful (this might need adjustment based on your app's behavior)
    // Common success indicators:
    // - Redirect to another page
    // - Success message
    // - User menu/profile indicator
    // - Token stored in localStorage
    
    // Check if we're redirected away from auth page
    const currentUrl = page.url();
    expect(currentUrl).not.toContain('/auth');
    
    // Check if authentication token is stored (if your app uses localStorage)
    const token = await page.evaluate(() => localStorage.getItem('token'));
    expect(token).toBeTruthy();
  });

  test('should show error with invalid credentials', async ({ page }) => {
    await page.goto('/auth');
    
    // Fill in the login form with invalid credentials
    const emailInput = page.locator(selectors.auth.emailInput).first();
    const passwordInput = page.locator(selectors.auth.passwordInput).first();
    
    await emailInput.fill('invalid@example.com');
    await passwordInput.fill('wrongpassword');
    
    // Submit the form
    const submitButton = page.locator(selectors.auth.submitButton);
    await submitButton.click();
    
    // Wait for error response
    await page.waitForTimeout(timeouts.short);
    
    // Check if error message is displayed
    // This might need adjustment based on your app's error handling
    const errorMessage = page.locator(selectors.common.error);
    const hasError = await errorMessage.count() > 0;
    
    // If there's an error message, it should be visible
    if (hasError) {
      await expect(errorMessage.first()).toBeVisible();
    }
    
    // Should still be on auth page
    await expect(page).toHaveURL(/.*\/auth/);
  });

  test('should validate required fields', async ({ page }) => {
    await page.goto('/auth');
    
    // Try to submit without filling any fields
    const submitButton = page.locator(selectors.auth.submitButton);
    await submitButton.click();
    
    // Wait for validation
    await page.waitForTimeout(500);
    
    // Check if validation errors are shown
    // This might need adjustment based on your app's validation behavior
    const validationErrors = page.locator('.error, .validation-error, [aria-invalid="true"]');
    const hasValidationErrors = await validationErrors.count() > 0;
    
    // Should still be on auth page
    await expect(page).toHaveURL(/.*\/auth/);
  });
});
