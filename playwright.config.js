import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './',
  timeout: 60000,
  
  // Match .spec.js DAN .js files
  testMatch: [
    '**/*.spec.js',
    '**/api-testing/*.js',
    '**/web-testing/*.js'
  ],
  testIgnore: '**/node_modules/**',
  
  use: {
    headless: false,
    screenshot: 'on',
    video: 'on',
    trace: 'on',
  },
  
  reporter: [
    ['html'],
    ['list']
  ],
  
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ],
});
