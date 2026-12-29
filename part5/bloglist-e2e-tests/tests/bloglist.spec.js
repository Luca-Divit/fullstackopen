const { test, expect, beforeEach, describe } = require("@playwright/test");

describe("Blog app", () => {
  beforeEach(async ({ page }) => {
    await page.goto("http://localhost:5173");
  });

  test("Login form is shown", async ({ page }) => {
    await expect(
      await page.getByRole("heading", { name: "Login" }),
    ).toBeVisible();
    await expect(await page.getByLabel("Username")).toBeVisible();
    await expect(await page.getByLabel("Password")).toBeVisible();
  });
});
