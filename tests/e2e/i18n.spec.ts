import { expect, test } from "@playwright/test";

test("Arabic lives under /ar with RTL document direction and Arabic copy", async ({ page }) => {
  await page.goto("/ar");
  await expect(page.locator("html")).toHaveAttribute("lang", "ar");
  await expect(page.locator("html")).toHaveAttribute("dir", "rtl");
  await expect(page.getByRole("heading", { level: 1 })).toHaveAccessibleName(/أحمد ناصر/);
  await expect(page.getByRole("navigation", { name: "التنقل الرئيسي" })).toBeVisible();
});

test("the language switch keeps the page, query and hash", async ({ page }) => {
  await page.goto("/?filter=commerce#work");
  await page.getByTestId("lang-switch").first().click();
  await expect(page).toHaveURL(/\/ar\?filter=commerce#work$/);
  await expect(page.locator("html")).toHaveAttribute("dir", "rtl");
  await page.getByTestId("lang-switch").first().click();
  await expect(page).toHaveURL(/\/\?filter=commerce#work$/);
  await expect(page.locator("html")).toHaveAttribute("dir", "ltr");
});

test("every locale ships prerendered HTML with lang, dir and hreflang alternates", async ({ request }) => {
  const arabic = await (await request.get("/ar/work/seazone")).text();
  expect(arabic).toContain('<html lang="ar" dir="rtl">');
  expect(arabic).toContain("دراسة حالة واجهات");
  expect(arabic).toMatch(/hreflang="en" href="[^"]+\/work\/seazone"/);
  expect(arabic).toMatch(/hreflang="x-default"/);
  const home = await (await request.get("/")).text();
  expect(home).toContain('<html lang="en" dir="ltr">');
  expect(home).toMatch(/hreflang="ar" href="[^"]+\/ar"/);
  const sitemap = await (await request.get("/sitemap.xml")).text();
  expect(sitemap).toContain("/ar/work/meiskan");
});

test("arrow keys follow reading direction in RTL", async ({ page }) => {
  await page.goto("/ar#workflow");
  const tabs = page.getByRole("tab");
  await tabs.first().focus();
  await page.keyboard.press("ArrowLeft");
  await expect(tabs.nth(1)).toBeFocused();
  await expect(tabs.nth(1)).toHaveAttribute("aria-selected", "true");
});

test("the shift essay pins and advances chapter by chapter with scroll", async ({ page }) => {
  await page.goto("/");
  const track = page.getByTestId("shift-track");
  await expect(track).toHaveAttribute("data-active", "0");
  const { top, height } = await track.evaluate((element: HTMLElement) => ({ top: element.getBoundingClientRect().top + window.scrollY, height: element.offsetHeight }));
  const viewport = page.viewportSize()!.height;
  await page.evaluate((y) => window.scrollTo(0, y), top + (height - viewport) * 0.97);
  await expect(track).toHaveAttribute("data-active", "5");
  // The whole essay is available to assistive tech regardless of scroll position.
  await expect(page.locator("#shift ol.sr-only > li")).toHaveCount(6);
});

test("reduced motion renders the essay as a static sequence", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/#shift");
  await expect(page.getByTestId("shift-static")).toBeVisible();
  await expect(page.getByTestId("shift-track")).toHaveCount(0);
});

test("one design token re-themes the site and persists", async ({ page }) => {
  await page.goto("/#approach");
  await page.locator('[data-swatch="coral"]').click();
  await expect(page.getByTestId("signal-value")).toHaveText("#ff7a59");
  const read = () => page.evaluate(() => getComputedStyle(document.documentElement).getPropertyValue("--signal").trim());
  expect(await read()).toBe("#ff7a59");
  await page.reload();
  expect(await read()).toBe("#ff7a59");
  await page.locator('[data-swatch="lime"]').click();
  expect(await read()).toBe("#d4ff3a");
});
