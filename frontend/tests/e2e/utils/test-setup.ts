import { test as base, expect, Page } from '@playwright/test';
import { loginUser, logoutUser, isAuthenticatedAlternative } from './test-helpers';

/**
 * Test setup utilities and fixtures for E2E tests
 */

// Define custom test fixtures
type TestFixtures = {
  authenticatedPage: Page;
};

/**
 * Test fixture that provides an authenticated page
 * Usage: test.use({ authenticatedPage: true })
 */
export const test = base.extend<TestFixtures>({
  authenticatedPage: async ({ page }, use) => {
    // Login the user
    await loginUser(page);
    
    // Pass the authenticated page to the test
    await use(page);
    
    // Cleanup: logout after test
    await logoutUser(page);
  },
});

export { expect };

/**
 * Helper function to create authenticated test groups
 * This provides a cleaner way to write tests that need authentication
 */
export function createAuthenticatedTestGroup(description: string, testFunction: (page: Page) => Promise<void>) {
  test.describe(description, () => {
    test('authenticated test', async ({ page }) => {
      await loginUser(page);
      await testFunction(page);
      await logoutUser(page);
    });
  });
}

/**
 * Helper function to create test with automatic authentication setup/teardown
 */
export function authenticatedTest(name: string, testFunction: (page: Page) => Promise<void>) {
  test(name, async ({ page }) => {
    await loginUser(page);
    await testFunction(page);
    await logoutUser(page);
  });
}

/**
 * Helper function to create test that requires no authentication
 */
export function publicTest(name: string, testFunction: (page: Page) => Promise<void>) {
  test(name, async ({ page }) => {
    await testFunction(page);
  });
}

/**
 * Helper function to create test that checks authentication redirects
 */
export function authRedirectTest(name: string, protectedRoute: string, expectedRedirect: string) {
  test(name, async ({ page }) => {
    // Try to access protected route without authentication
    await page.goto(protectedRoute);
    
    // Should be redirected to auth page
    await expect(page).toHaveURL(new RegExp(expectedRedirect));
  });
}

/**
 * Helper function to create test with robust authentication handling
 * Uses alternative authentication checking when localStorage is problematic
 */
export function robustAuthenticatedTest(name: string, testFunction: (page: Page) => Promise<void>) {
  test(name, async ({ page }) => {
    // Always login for robust tests
    await loginUser(page);
    
    // Verify authentication worked
    const isAuth = await isAuthenticatedAlternative(page);
    if (!isAuth) {
      throw new Error('Authentication failed - could not verify login status');
    }
    
    await testFunction(page);
    await logoutUser(page);
  });
}
