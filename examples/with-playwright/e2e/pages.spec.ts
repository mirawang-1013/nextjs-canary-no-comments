import { test, expect } from "@playwright/test";

test("should navigate to the about page", async ({ page }) => {
  
  await page.goto("/home");
  
  await page.getByText("About Page").click();
  
  await expect(page).toHaveURL("/home/about");
  
  await expect(page.getByRole("heading", { level: 1 })).toContainText(
    "About Page",
  );
});
