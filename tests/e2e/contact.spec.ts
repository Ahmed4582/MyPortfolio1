import { expect, test } from "@playwright/test";

test("contact form validates and fails safely without EmailJS configuration", async ({ page }) => {
  await page.goto("/#contact");
  const name = page.getByLabel(/^name/i);
  const email = page.getByLabel(/^email/i);
  const message = page.getByLabel(/^message/i);
  const submit = page.getByRole("button", { name: /send message/i });

  await submit.click();
  await expect(page.getByText(/at least 2 characters/i)).toBeVisible();
  await expect(page.getByText(/valid email address/i)).toBeVisible();
  await expect(page.getByText(/at least 10 characters/i)).toBeVisible();
  await expect(name).toBeFocused();
  await expect(name).toHaveAttribute("aria-invalid", "true");

  await name.fill("Recruiter");
  await email.fill("recruiter@example.com");
  await message.fill("A valid test message that must never reach EmailJS.");
  await submit.click();
  await expect(page.getByRole("status").filter({ hasText: /not configured/i })).toBeVisible();
  await expect(page.getByRole("link", { name: /email me directly/i })).toHaveAttribute("href", "mailto:an2900234@gmail.com");
  await expect(message).toHaveValue(/valid test message/);
});

test("layouts never overflow horizontally", async ({ page }) => {
  for (const viewport of [{ width: 360, height: 800 }, { width: 768, height: 1024 }, { width: 1440, height: 1000 }]) {
    await page.setViewportSize(viewport);
    for (const path of ["/", "/work/seazone", "/?project=pos-dashboard", "/ar", "/ar/work/pos-dashboard", "/ar?project=seazone"]) {
      await page.goto(path);
      await expect(page.locator("main")).toBeVisible();
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth + 1)).toBe(true);
    }
  }
});

test("mobile menu is a modal dialog that navigates and closes @mobile", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByTestId("signal-field")).toBeVisible();
  await page.getByRole("button", { name: "Open menu" }).click();
  const menu = page.getByRole("dialog", { name: "Menu" });
  await expect(menu).toBeVisible();
  await expect(page.getByRole("button", { name: "Close menu" })).toBeFocused();
  await menu.getByRole("link", { name: /contact/i }).click();
  await expect(page.getByTestId("mobile-menu")).not.toHaveAttribute("open");
  await expect(page.locator("#contact")).toBeInViewport();
});

test("Arabic on a phone: switcher in the header, RTL menu navigates @mobile", async ({ page }) => {
  await page.goto("/");
  await page.locator("header").getByTestId("lang-switch").click();
  await expect(page).toHaveURL(/\/ar$/);
  await expect(page.locator("html")).toHaveAttribute("dir", "rtl");
  await page.getByRole("button", { name: "افتح القائمة" }).click();
  await page.getByRole("dialog", { name: "القائمة" }).getByRole("link", { name: "تواصل" }).click();
  await expect(page.locator("#contact")).toBeInViewport();
  await expect(page).toHaveURL(/\/ar#contact$/);
});
