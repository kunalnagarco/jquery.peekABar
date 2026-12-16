import { defineConfig } from '@playwright/test';

// Smoke tests for the built files in dist/. Run `yarn build` first.
export default defineConfig({
  testDir: './e2e',
  testMatch: '*.e2e.mjs',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  reporter: process.env.CI ? [['github'], ['list']] : 'list',
  use: { browserName: 'chromium' },
});
