import { defineConfig, devices } from '@playwright/test';

const PORT = 4173;
const BASE_URL = `http://localhost:${PORT}`;

// These tests run against the built site, so run `npm run build` first.
export default defineConfig({
  testDir: 'e2e',
  fullyParallel: true,
  use: { baseURL: BASE_URL },
  projects: [{ name: 'chromium', use: devices['Desktop Chrome'] }],
  webServer: {
    command: `npm run preview -- --port ${PORT} --strictPort`,
    url: BASE_URL,
  },
});
