import { expect, test } from "@playwright/test";

test("contact validation and missing EmailJS configuration fail safely", async ({ page }) => {
  await page.goto("/#Contact");

  const name = page.getByLabel(/name.*required/i);
  const email = page.getByLabel(/email.*required/i);
  const message = page.getByLabel(/message.*required/i);
  const submit = page.getByRole("button", { name: /send message/i });

  await expect(name).toBeVisible();
  await expect(email).toHaveAttribute("type", "email");
  await expect(message).toBeVisible();

  await submit.click();
  await expect(page.getByText(/at least 2 characters/i)).toBeVisible();
  await expect(page.getByText(/valid email address/i)).toBeVisible();
  await expect(page.getByText(/message of at least 10 characters/i)).toBeVisible();

  await name.fill("Ahmed");
  await email.fill("invalid-email");
  await message.fill("short");
  await submit.click();
  await expect(page.getByText(/valid email address/i)).toBeVisible();
  await expect(page.getByText(/message of at least 10 characters/i)).toBeVisible();

  await email.fill("visitor@example.com");
  await message.fill("A valid test message that must never reach EmailJS.");
  await submit.click();
  await expect(page.getByRole("status")).toContainText(/form is not configured/i);
  await expect(page.getByRole("link", { name: /email me directly/i })).toHaveAttribute("href", "mailto:an2900234@gmail.com");
  await expect(name).toHaveValue("Ahmed");
  await expect(message).toHaveValue(/valid test message/i);
});

test("critical layouts avoid horizontal document overflow", async ({ page }) => {
  for (const viewport of [
    { width: 375, height: 900 },
    { width: 768, height: 1024 },
    { width: 1440, height: 1000 },
  ]) {
    await page.setViewportSize(viewport);
    for (const path of ["/", "/work/seazone"]) {
      await page.goto(path);
      await expect(page.locator("main")).toBeVisible();
      await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth + 1)).toBe(true);
    }
  }
});
