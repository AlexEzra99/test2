import { test, expect } from '@playwright/test';
import { defaultUser, selectors, timeouts } from './utils/test-config';
import { loginUser, isAuthenticated, isAuthenticatedAlternative, logoutUser } from './utils/test-helpers';

test.describe('Basic Authentication', () => {
  test('should login successfully with default user', async ({ page }) => {
    await page.goto('/auth');
    
    // Fill in credentials
    const emailInput = page.locator(selectors.auth.emailInput).first();
    const passwordInput = page.locator(selectors.auth.passwordInput).first();
    
    await emailInput.fill(defaultUser.email);
    await passwordInput.fill(defaultUser.password);
    
    // Submit form
    const submitButton = page.locator(selectors.auth.submitButton);
    await submitButton.click();
    
    // Wait for login to process
    await page.waitForTimeout(timeouts.medium);
    
    // Check if we're redirected away from auth page
    const currentUrl = page.url();
    expect(currentUrl).not.toContain('/auth');
  });

  test('should handle localStorage access gracefully', async ({ page }) => {
    // This test demonstrates that localStorage access issues are handled gracefully
    
    // Try to check authentication status
    const authStatus = await isAuthenticated(page);
    console.log('Authentication status check result:', authStatus);
    
    // The function should not throw an error even if localStorage is inaccessible
    expect(typeof authStatus).toBe('boolean');
  });

  test('should use alternative authentication check when needed', async ({ page }) => {
    // This test uses the alternative authentication method
    const authStatus = await isAuthenticatedAlternative(page);
    console.log('Alternative auth check result:', authStatus);
    
    // Should return a boolean without throwing errors
    expect(typeof authStatus).toBe('boolean');
  });

  test('should login and verify access to protected route', async ({ page }) => {
    // Login first
    await loginUser(page);
    
    // Try to access protected route
    await page.goto('/todo');
    
    // Should be able to access (not redirected to auth)
    const currentUrl = page.url();
    expect(currentUrl).toContain('/todo');
    
    // Cleanup
    await logoutUser(page);
  });

  test('should handle logout gracefully', async ({ page }) => {
    // Login first
    await loginUser(page);
    
    // Logout (should not throw localStorage errors)
    await logoutUser(page);
    
    // Try to access protected route after logout
    await page.goto('/todo');
    
    // Should be redirected to auth
    const currentUrl = page.url();
    expect(currentUrl).toContain('/auth');
  });
});
