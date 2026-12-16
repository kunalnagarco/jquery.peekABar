import { defineConfig } from '@playwright/test';

const PLUGIN_TESTS = 'peekabar.e2e.mjs';

// Tests for the built files in dist/. Run `yarn build` first.
export default defineConfig({
  testDir: './e2e',
  testMatch: '*.e2e.mjs',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  reporter: process.env.CI ? [['github'], ['list']] : 'list',
  projects: [
    { name: 'chromium', use: { browserName: 'chromium' } },
    // Only the plugin itself can behave differently in other browsers.
    {
      name: 'firefox',
      testMatch: PLUGIN_TESTS,
      use: { browserName: 'firefox' },
    },
    // The engine behind Safari.
    {
      name: 'webkit',
      testMatch: PLUGIN_TESTS,
      use: { browserName: 'webkit' },
    },
  ],
});
