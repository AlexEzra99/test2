import { test, expect } from '@playwright/test';
import { selectors, timeouts } from './utils/test-config';
import { loginUser, verifySeededTodos, setupAuthenticatedTest, teardownAuthenticatedTest } from './utils/test-helpers';

test.describe('Todo Page', () => {
  test('should redirect to auth when not authenticated', async ({ page }) => {
    await page.goto('/todo');
    
    // Should be redirected to auth page if not authenticated
    await expect(page).toHaveURL(/.*\/auth/);
  });

  test('should load todo page successfully when authenticated', async ({ page }) => {
    await setupAuthenticatedTest(page);
    await page.goto('/todo');
    
    // Check if the page loads without errors
    await expect(page.locator(selectors.common.body)).toBeVisible();
    
    // Check if we're on the todo page
    await expect(page).toHaveURL(/.*\/todo/);
    
    await teardownAuthenticatedTest(page);
  });

  test('should display todo interface when authenticated', async ({ page }) => {
    await setupAuthenticatedTest(page);
    await page.goto('/todo');
    
    // Look for todo-related elements
    const hasTodoInterface = await page.locator('.todo').count() > 0;
    expect(hasTodoInterface).toBeTruthy();
    
    await teardownAuthenticatedTest(page);
  });

  test('should have add todo functionality', async ({ page }) => {
    await setupAuthenticatedTest(page);
    await page.goto('/todo');
    
    // Look for add todo button or form
    const addButton = page.locator('button:has-text("Add"), button:has-text("New"), .add-todo, [data-testid="add-todo"]');
    const hasAddButton = await addButton.count() > 0;
    expect(hasAddButton).toBeTruthy();
    
    await teardownAuthenticatedTest(page);
  });

  test('should display todo items for authenticated user', async ({ page }) => {
    await setupAuthenticatedTest(page);
    await page.goto('/todo');
    
    // Look for todo items (should show the seeded todos)
    const todoItems = page.locator('.todo-item, .todo, [data-testid="todo-item"]');
    
    // Check if todo items are displayed
    await expect(todoItems.first()).toBeVisible();
    
    // Verify seeded todos are visible using the helper function
    await verifySeededTodos(page);
    
    await teardownAuthenticatedTest(page);
  });

  test('should be accessible', async ({ page }) => {
    await setupAuthenticatedTest(page);
    await page.goto('/todo');
    
    // Check for proper heading structure
    const headings = page.locator(selectors.common.headings);
    await expect(headings.first()).toBeVisible();
    
    // Check for proper list structure
    const hasList = await page.locator('.todo-item').count() > 0;
    expect(hasList).toBeTruthy();
    
    await teardownAuthenticatedTest(page);
  });

  test('should handle todo interactions', async ({ page }) => {
    await setupAuthenticatedTest(page);
    await page.goto('/todo');
    
    // Look for interactive elements like checkboxes or delete buttons
    const interactiveElements = page.locator('input[type="checkbox"], button:has-text("Delete"), button:has-text("Edit")');
    
    // If there are interactive elements, test them
    if (await interactiveElements.count() > 0) {
      const firstElement = interactiveElements.first();
      await expect(firstElement).toBeVisible();
    }
    
    await teardownAuthenticatedTest(page);
  });
});
