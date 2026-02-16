import { defineConfig } from "playwright/test";

export default defineConfig({
  testDir: ".",
  timeout: 30_000,
  use: {
    baseURL: "http://localhost:3000",
    screenshot: "off",
  },
  projects: [
    {
      name: "chromium",
      use: { browserName: "chromium" },
    },
  ],
  webServer: {
    command: "bun scripts/dev.ts",
    port: 3000,
    reuseExistingServer: true,
    cwd: "..",
  },
  outputDir: "../test-results",
  reporter: [["list"]],
});
