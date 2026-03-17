// @ts-check
import { defineConfig } from '@playwright/test';

const frontendPort = 8070;
const appUrl = `http://localhost:${frontendPort}`;

export default defineConfig({
  reporter: 'list',
  workers: 1,
  timeout: 10000,
  testTimeout: 15000,
  expect: {
    timeout: 5000,
  },
  testDir: './tests',
  outputDir: './test-results',
  expect: {
    toHaveScreenshot: { maxDiffPixels: 10 },
  },
  use: {
    browserName: 'chromium',
    baseURL: appUrl,
    actionTimeout: 5000,
  },
  webServer: {
    command: 'make run',
    reuseExistingServer: true,
    url: appUrl,
    timeout: 30000,
  },
});
