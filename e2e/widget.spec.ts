import { test, expect } from "playwright/test";

test("widget renders with unified layout", async ({ page }) => {
  await page.goto("/");

  const widget = page.locator(".pc-widget");
  await expect(widget).toBeVisible();

  // Title
  await expect(page.locator(".pc-title")).toHaveText("Plant Calendar");

  // No tabs
  await expect(page.locator(".pc-tab")).toHaveCount(0);

  // Take initial screenshot
  await page.screenshot({
    path: "e2e/screenshots/widget-initial.png",
    fullPage: true,
  });
});

test("config bar has frost date inputs", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator(".pc-config")).toBeVisible();

  // Two date inputs
  const dateInputs = page.locator('.pc-config-input[type="date"]');
  await expect(dateInputs).toHaveCount(2);

  // Plant picker button
  await expect(page.locator(".pc-config-picker-btn")).toBeVisible();
});

test("calendar grid renders 12 months", async ({ page }) => {
  await page.goto("/");

  const months = page.locator(".pc-month");
  await expect(months).toHaveCount(12);

  // Legend is visible
  await expect(page.locator(".pc-calendar-legend")).toBeVisible();
});

test("agenda sidebar is visible", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator(".pc-sidebar")).toBeVisible();
  await expect(page.locator(".pc-agenda-title")).toHaveText("Agenda");
});

test("setting frost dates populates schedule", async ({ page }) => {
  await page.goto("/");

  // Fill in frost dates
  const dateInputs = page.locator('.pc-config-input[type="date"]');
  await dateInputs.nth(0).fill("2026-04-15");
  await dateInputs.nth(1).fill("2026-10-15");

  // Wait for events to render in agenda
  await expect(page.locator(".pc-agenda-item").first()).toBeVisible();

  // Calendar should show event dots
  await expect(page.locator(".pc-day--has-events").first()).toBeVisible();

  // Take screenshot with data
  await page.screenshot({
    path: "e2e/screenshots/widget-with-data.png",
    fullPage: true,
  });
});
