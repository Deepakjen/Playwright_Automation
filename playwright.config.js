// @ts-check
import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  
  timeout:  6 * 10000,
  // expect: {
  //   timeout: 2 * 1000,
  // },
  use: {
    browserName: 'chromium',
    headless: false,
  },

});

