import { Page, expect } from '@playwright/test';
import { defaultUser, selectors, timeouts } from './test-config';

/**
 * Test helper functions for E2E tests
 */

/**
 * Login helper function that authenticates a user
 */
export async function loginUser(page: Page): Promise<void> {
  await page.goto('/auth');
  
  const emailInput = page.locator(selectors.auth.emailInput).first();
  const passwordInput = page.locator(selectors.auth.passwordInput).first();
  
  await emailInput.fill(defaultUser.email);
  await passwordInput.fill(defaultUser.password);
  
  const submitButton = page.locator(selectors.auth.submitButton);
  await submitButton.click();
  
  // Wait for login to complete
  await page.waitForTimeout(timeouts.medium);
}

/**
 * Login helper function that authenticates a user and waits for redirect
 */
export async function loginUserAndWaitForRedirect(page: Page, expectedRedirectUrl?: string): Promise<void> {
  await loginUser(page);
  
  if (expectedRedirectUrl) {
    await page.waitForURL(expectedRedirectUrl);
  } else {
    // Wait for any redirect away from auth page
    await page.waitForFunction(() => !window.location.pathname.includes('/auth'), { timeout: timeouts.long });
  }
}

/**
 * Check if user is authenticated by looking for token in localStorage
 * Handles cases where localStorage access might be restricted
 */
export async function isAuthenticated(page: Page): Promise<boolean> {
  try {
    // Wait for the page to be ready
    await page.waitForLoadState('domcontentloaded');
    
    // Try to access localStorage with error handling
    const token = await page.evaluate(() => {
      try {
        return localStorage.getItem('token');
      } catch (error) {
        // If localStorage is not accessible, return null
        return null;
      }
    });
    
    return !!token;
  } catch (error) {
    // If there's any error accessing localStorage, assume not authenticated
    console.warn('Could not check authentication status:', error);
    return false;
  }
}

/**
 * Logout helper function (clears localStorage)
 * Handles cases where localStorage access might be restricted
 */
export async function logoutUser(page: Page): Promise<void> {
  try {
    await page.waitForLoadState('domcontentloaded');
    
    await page.evaluate(() => {
      try {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
      } catch (error) {
        // If localStorage is not accessible, just continue
        console.warn('Could not clear localStorage:', error);
      }
    });
  } catch (error) {
    console.warn('Could not logout user:', error);
  }
}

/**
 * Ensure user is logged in, login if not already authenticated
 */
export async function ensureAuthenticated(page: Page): Promise<void> {
  try {
    const authenticated = await isAuthenticated(page);
    if (!authenticated) {
      await loginUser(page);
    }
  } catch (error) {
    // If we can't check authentication, just login
    console.warn('Could not check authentication, logging in:', error);
    await loginUser(page);
  }
}

/**
 * Wait for page to be fully loaded
 */
export async function waitForPageLoad(page: Page): Promise<void> {
  await page.waitForLoadState('networkidle');
  await page.waitForLoadState('domcontentloaded');
}

/**
 * Check if element exists and is visible
 */
export async function expectElementVisible(page: Page, selector: string, description?: string): Promise<void> {
  const element = page.locator(selector);
  await expect(element.first(), description).toBeVisible();
}

/**
 * Check if element exists
 */
export async function expectElementExists(page: Page, selector: string, description?: string): Promise<boolean> {
  const element = page.locator(selector);
  const count = await element.count();
  expect(count > 0, description).toBeTruthy();
  return count > 0;
}

/**
 * Fill form field with value
 */
export async function fillFormField(page: Page, selector: string, value: string): Promise<void> {
  const field = page.locator(selector);
  await field.fill(value);
}

/**
 * Click button by text
 */
export async function clickButtonByText(page: Page, text: string): Promise<void> {
  const button = page.locator(`button:has-text("${text}")`);
  await button.click();
}

/**
 * Check page title
 */
export async function expectPageTitle(page: Page, expectedTitle: string | RegExp): Promise<void> {
  await expect(page).toHaveTitle(expectedTitle);
}

/**
 * Check current URL
 */
export async function expectCurrentURL(page: Page, expectedURL: string | RegExp): Promise<void> {
  await expect(page).toHaveURL(expectedURL);
}

/**
 * Wait for navigation to specific URL
 */
export async function waitForNavigation(page: Page, url: string | RegExp): Promise<void> {
  await page.waitForURL(url);
}

/**
 * Check if element has text
 */
export async function expectElementHasText(page: Page, selector: string, text: string | RegExp): Promise<void> {
  const element = page.locator(selector);
  await expect(element.first()).toHaveText(text);
}

/**
 * Verify that seeded todos are visible on the page
 */
export async function verifySeededTodos(page: Page): Promise<void> {
  const todoText = await page.locator('body').textContent();
  expect(todoText).toContain('Complete E2E Testing Setup');
  expect(todoText).toContain('Write API Documentation');
  expect(todoText).toContain('Implement User Authentication');
}

/**
 * Alternative authentication check that doesn't rely on localStorage
 * This can be used when localStorage access is problematic
 */
export async function isAuthenticatedAlternative(page: Page): Promise<boolean> {
  try {
    // Check if we're redirected to auth page (indicates not authenticated)
    const currentUrl = page.url();
    if (currentUrl.includes('/auth')) {
      return false;
    }
    
    // Try to access a protected route and see if we get redirected
    await page.goto('/todo');
    await page.waitForTimeout(1000); // Brief wait
    
    const currentUrlAfter = page.url();
    if (currentUrlAfter.includes('/auth')) {
      // Redirected to auth, so not authenticated
      return false;
    }
    
    // If we can access todo page, we're likely authenticated
    return true;
  } catch (error) {
    console.warn('Could not check authentication status:', error);
    return false;
  }
}

/**
 * Setup function for authenticated tests
 */
export async function setupAuthenticatedTest(page: Page): Promise<void> {
  await ensureAuthenticated(page);
  await waitForPageLoad(page);
}

/**
 * Teardown function for authenticated tests
 */
export async function teardownAuthenticatedTest(page: Page): Promise<void> {
  await logoutUser(page);
}
