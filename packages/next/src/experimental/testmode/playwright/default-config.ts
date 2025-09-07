import { devices, type PlaywrightTestConfig } from '@playwright/test'
import type { NextOptionsConfig } from './next-options'


export const defaultPlaywrightConfig: PlaywrightTestConfig<NextOptionsConfig> =
  {
    testMatch: '{app,pages}/**/*.spec.{t,j}s',
    fullyParallel: true,
    forbidOnly: process.env.CI === 'true',
    retries: process.env.CI === 'true' ? 2 : 0,
    reporter: [['list'], ['html', { open: 'never' }]],
    use: {
      baseURL: 'http://127.0.0.1:3000',
      trace: 'on-first-retry',
    },
    projects: [
      {
        name: 'chromium',
        use: { ...devices['Desktop Chrome'] },
      },

      {
        name: 'firefox',
        use: { ...devices['Desktop Firefox'] },
      },

      {
        name: 'webkit',
        use: { ...devices['Desktop Safari'] },
      },
    ],
    webServer: {
      command: process.env.CI === 'true' ? 'next start' : 'next dev',
      url: 'http://127.0.0.1:3000',
      reuseExistingServer: process.env.CI !== 'true',
    },
  }
