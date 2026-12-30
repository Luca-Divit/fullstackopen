const { test, expect, beforeEach, describe } = require("@playwright/test");

describe("Blog app", () => {
  beforeEach(async ({ page, request }) => {
    await request.post("http://localhost:5173/api/test/reset");
    await request.post("http://localhost:5173/api/users", {
      data: {
        name: "Ajeje Brazorf",
        username: "ajejeb",
        password: "pluritimbrato",
      },
    });

    await page.goto("http://localhost:5173");
  });

  test("Login form is shown", async ({ page }) => {
    await expect(
      await page.getByRole("heading", { name: "Login" }),
    ).toBeVisible();
    await expect(page.getByLabel("Username")).toBeVisible();
    await expect(page.getByLabel("Password")).toBeVisible();
  });

  describe("Login", () => {
    test("succeeds with correct credentials", async ({ page }) => {
      await page.getByLabel("Username").fill("ajejeb");
      await page.getByLabel("Password").fill("pluritimbrato");
      await page.getByRole("button", { name: "Login" }).click();

      await expect(page.getByText("Ajeje Brazorf logged in")).toBeVisible();
    });

    test("fails with wrong credentials", async ({ page }) => {
      await page.getByLabel("Username").fill("ajejeb");
      await page.getByLabel("Password").fill("nopluritimbrato");
      await page.getByRole("button", { name: "Login" }).click();

      await expect(page.locator(".error")).toBeVisible();
    });
  });

  describe("When logged in", () => {
    beforeEach(async ({ page }) => {
      await page.getByLabel("Username").fill("ajejeb");
      await page.getByLabel("Password").fill("pluritimbrato");
      await page.getByRole("button", { name: "Login" }).click();
    });

    test("a new blog can. be created", async ({ page }) => {
      await page.getByRole("button", { name: "Create blog" }).click();

      await page.getByLabel("Title").fill("a test blog");
      await page.getByLabel("Author").fill("playwright");
      await page.getByLabel("Url").fill("localhost");

      await page.getByRole("button", { name: "Create blog" }).click();

      await expect(page.locator(".notification")).toBeVisible();
      await expect(
        page.getByText(/a test blog ?[ ,-] playwright/),
      ).toBeVisible();
    });

    test("a blog can be liked", async ({ page }) => {
      await page.getByRole("button", { name: "Create blog" }).click();
      await page.getByLabel("Title").fill("a test blog");
      await page.getByLabel("Author").fill("playwright");
      await page.getByLabel("Url").fill("localhost");
      await page.getByRole("button", { name: "Create blog" }).click();

      await page.getByRole("button", { name: "show" }).click();
      await expect(page.getByText("0")).toBeVisible();
      await page.getByRole("button", { name: "like" }).click();
      await expect(page.getByText("1")).toBeVisible();
    });
  });
});
