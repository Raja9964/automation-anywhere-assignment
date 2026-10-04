import { defineConfig, devices } from '@playwright/test';
import { env } from './src/config/env';
import { STORAGE_STATE } from './src/config/paths';

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: env.CI,
  retries: env.CI ? 2 : 0,
  workers: env.CI ? 2 : undefined,
  timeout: 30_000,
  expect: { timeout: 5_000 },
  reporter: env.CI
    ? [['github'], ['list'], ['html', { open: 'never', title: 'Pagewright test report' }]]
    : [['list'], ['html', { open: 'never', title: 'Pagewright test report' }]],
  use: {
    testIdAttribute: 'data-test',
    // CI keeps every trace so the published report can replay any test.
    trace: env.CI ? 'on' : 'retain-on-failure',
    screenshot: 'only-on-failure',
    video: env.CI ? 'retain-on-failure' : 'off',
  },
  projects: [
    {
      name: 'setup',
      testMatch: /.*\.setup\.ts/,
      use: { ...devices['Desktop Chrome'], baseURL: env.SAUCE_BASE_URL },
    },
    {
      name: 'chromium',
      testDir: './tests/ui',
      dependencies: ['setup'],
      use: {
        ...devices['Desktop Chrome'],
        baseURL: env.SAUCE_BASE_URL,
        storageState: STORAGE_STATE,
      },
    },
    {
      name: 'api',
      testDir: './tests/api',
      use: {
        baseURL: env.BOOKER_BASE_URL,
        extraHTTPHeaders: { Accept: 'application/json' },
      },
    },
  ],
});
