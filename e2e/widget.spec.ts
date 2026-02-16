import { test, expect } from "playwright/test";

test("widget renders in target div", async ({ page }) => {
  await page.goto("/");

  // Wait for the widget to render
  const widget = page.locator(".pc-widget");
  await expect(widget).toBeVisible();

  // Verify the title renders
  await expect(page.locator(".pc-title")).toHaveText("Plant Calendar");

  // Verify tabs are present
  await expect(page.locator(".pc-tab")).toHaveCount(3);

  // Take a full-page screenshot for AI assessment
  await page.screenshot({
    path: "e2e/screenshots/widget-initial.png",
    fullPage: true,
  });
});

test("view switching works", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator(".pc-widget")).toBeVisible();

  // Click Agenda tab
  await page.click('text=Agenda');
  await expect(page.locator(".pc-agenda")).toBeVisible();

  await page.screenshot({
    path: "e2e/screenshots/widget-agenda.png",
    fullPage: true,
  });

  // Click Settings tab
  await page.click('text=Settings');
  await expect(page.locator(".pc-settings")).toBeVisible();

  await page.screenshot({
    path: "e2e/screenshots/widget-settings.png",
    fullPage: true,
  });
});
