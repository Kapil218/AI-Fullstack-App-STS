import { test, expect } from "@playwright/test";

test.describe("Admin user management", () => {
  test("admin can open users page and create a user", async ({ page }) => {
    const uniqueEmail = `e2e-user-${Date.now()}@sts.local`;

    await page.goto("/login");
    await page.getByTestId("login-email").fill("admin@sts.local");
    await page.getByTestId("login-password").fill("Password123!");
    await page.getByTestId("login-submit").click();
    await expect(page).toHaveURL(/\/tickets/);

    await page.getByTestId("nav-users").click();
    await expect(page.getByTestId("users-page")).toBeVisible();

    await page.getByTestId("user-name").fill("E2E Test User");
    await page.getByTestId("user-email").fill(uniqueEmail);
    await page.getByTestId("user-password").fill("Password123!");
    await page.getByTestId("user-role").selectOption("USER");
    await page.getByTestId("user-save").click();

    await expect(page.getByTestId("users-table")).toContainText(uniqueEmail);
  });
});
