/**
 * Test configuration constants for E2E tests
 */

export const TEST_CONFIG = {
  // Default user credentials (seeded in database)
  defaultUser: {
    email: 'test-e2e@example.com',
    password: 'FooBar_123'
  },
  
  // Test timeouts
  timeouts: {
    short: 1000,
    medium: 2000,
    long: 5000
  },
  
  // Common selectors
  selectors: {
    auth: {
      emailInput: 'input[type="email"], input[name="email"], input[placeholder*="email" i]',
      passwordInput: 'input[type="password"], input[name="password"], input[placeholder*="password" i]',
      submitButton: '#sign-in-button'
    },
    common: {
      body: 'body',
      form: 'form, .form, [role="form"]',
      headings: 'h1, h2, h3, h4, h5, h6',
      error: '.error, .alert, .message, [role="alert"]'
    }
  },
  
  // Expected seeded todo items
  seededTodos: [
    'Complete E2E Testing Setup',
    'Write API Documentation', 
    'Implement User Authentication'
  ]
} as const;

// Export individual configs for convenience
export const { defaultUser, timeouts, selectors, seededTodos } = TEST_CONFIG;
