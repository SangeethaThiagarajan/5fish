import { defineConfig, devices } from '@playwright/test'

export default defineConfig({
  testDir: './tests',
  testMatch: '**/*.spec.ts',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1: 0,
  //workers: process.env.CI ? 1 : undefined,
  workers: process.env.CI ? 3 : 1,
  //reporter: 'list',
    globalSetup: './global-setup.ts',
 reporter: [
  //['html', { open: 'never' }],
  //['list'],
  ['line'],
  ['allure-playwright',
      {
        detail: true,
        outputFolder: 'allure-results',
        suiteTitle: true,
      },
    ],
  ],

  use: {
    headless:false,
    baseURL: process.env.BASE_URL || 'http://localhost:3030',
    screenshot:"only-on-failure",
    video:"retain-on-failure",
    // trace: 'on-first-retry',
    //commented for testing
    trace: 'retain-on-failure',
    locale: 'en-AU',
    timezoneId: 'Australia/Sydney'
  },

  timeout: 60_000,

  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
    // {
    //   name: 'firefox',
    //   use: { ...devices['Desktop Firefox'] },
    //   //dependencies: ['setup'],
    // },
    
  ],

  // Start the dev server manually: npm run 5fish:dev
  // webServer is omitted — tests expect server already running on localhost:3000
})
