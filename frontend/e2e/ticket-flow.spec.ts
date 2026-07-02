import { test, expect } from "@playwright/test";

test.describe("Ticket lifecycle", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/login");
    await page.getByTestId("login-email").fill("agent@sts.local");
    await page.getByTestId("login-password").fill("Password123!");
    await page.getByTestId("login-submit").click();
    await expect(page).toHaveURL(/\/tickets/);
  });

  test("agent can search, filter, and view tickets", async ({ page }) => {
    await expect(page.getByTestId("tickets-page")).toBeVisible();
    await page.getByTestId("ticket-search").fill("login");
    await page.getByTestId("status-filter").selectOption("OPEN");
    await page.getByTestId("priority-filter").selectOption("HIGH");
    await expect(page.locator("article").first()).toBeVisible({ timeout: 10000 });
  });

  test("agent can transition ticket through valid states", async ({ page }) => {
    await page.getByRole("link", { name: /Cannot login to dashboard/i }).click();
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();

    await page.getByTestId("status-IN_PROGRESS").click();
    await expect(page.getByText("In Progress")).toBeVisible();

    await page.getByTestId("status-RESOLVED").click();
    await expect(page.getByText("Resolved")).toBeVisible();

    await page.getByTestId("status-CLOSED").click();
    await expect(page.getByText("Closed")).toBeVisible();
  });
});
