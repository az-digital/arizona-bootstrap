import { defineConfig, devices } from '@playwright/test';

// Computed-style tests for the heading modes and heading custom properties
// (tests/headings.spec.ts). Each test compiles the Sass itself and loads the
// CSS into a blank page, so there is no site to build or serve.
export default defineConfig({
  testDir: './tests',
  testMatch: 'headings.spec.ts',
  forbidOnly: !!process.env.CI,
  reporter: process.env.CI ? 'github' : 'list',
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ],
});
