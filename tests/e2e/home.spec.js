import { expect, test } from "@playwright/test";

test("code-to-interface intro plays on document loads without delaying the mounted portfolio", async ({ page }) => {
  await page.goto("/");

  const intro = page.getByTestId("code-intro-overlay");
  await expect(intro).toBeVisible();
  await expect(intro.locator(".code-panel--one")).toContainText("const app = createInterface();");
  await expect(intro.locator(".code-core")).toBeVisible();
  await expect(page.locator("main h1")).toHaveCount(1);
  await expect(page.locator("html")).toHaveClass(/intro-scroll-lock/);

  await page.waitForTimeout(250);
  expect(await page.evaluate(() => performance.getEntriesByType("resource").some(({ name }) => name.includes("HeroScene-")))).toBe(false);

  await expect(intro).toHaveCount(0);
  await expect(page.locator("html")).not.toHaveClass(/intro-scroll-lock/);
  await expect(page.getByRole("heading", { level: 1, name: /frontend developer/i })).toBeVisible();
  await expect(page.getByRole("link", { name: "Explore My Work" })).toBeEnabled();

  await page.reload();
  await expect(page.getByTestId("code-intro-overlay")).toBeVisible();
  await expect(page.getByTestId("code-intro-overlay")).toHaveCount(0);
  await expect(page.locator("html")).not.toHaveClass(/intro-scroll-lock/);
});

test("code intro does not replay during SPA navigation", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByTestId("code-intro-overlay")).toHaveCount(0);

  await page.getByRole("link", { name: /Read the SeaZone case study/i }).first().click();
  await expect(page).toHaveURL(/\/work\/seazone$/);
  await expect(page.getByTestId("code-intro-overlay")).toHaveCount(0);

  await page.getByRole("link", { name: "Selected Work" }).first().click();
  await expect(page).toHaveURL(/\/#Portofolio$/);
  await expect(page.getByTestId("code-intro-overlay")).toHaveCount(0);
});

test("home navigation and primary calls to action remain available", async ({ page }) => {
  await page.goto("/");

  await expect(page.getByRole("heading", { level: 1, name: /frontend developer/i })).toBeVisible();
  await expect(page.locator("main h1")).toHaveCount(1);
  await expect(page.getByRole("link", { name: /resume/i }).first()).toHaveAttribute("href", /drive\.google\.com/);

  const primaryNavigation = page.getByRole("navigation", { name: "Primary navigation" });
  for (const [name, sectionId, heading] of [
    ["Work", "Portofolio", /selected work/i],
    ["About", "About", /engineering interfaces/i],
    ["Experience", "Experience", /practical work/i],
    ["Contact", "Contact", /build something useful/i],
  ]) {
    await primaryNavigation.getByRole("link", { name, exact: true }).click();
    await expect(page.locator(`#${sectionId}`)).toBeInViewport();
    await expect(page.getByRole("heading", { name: heading })).toBeVisible();
  }
});

test("desktop mounts the lazy decorative Hero scene without blocking content", async ({ page }) => {
  await page.goto("/");

  await expect(page.getByRole("heading", { level: 1, name: /frontend developer/i })).toBeVisible();
  await expect(page.locator("#Home canvas")).toBeVisible();
  await expect.poll(() => page.evaluate(() => performance.getEntriesByType("resource").some(({ name }) => name.includes("HeroScene-")))).toBe(true);
});

test("reduced motion keeps the static Hero artifact and does not load WebGL", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");

  await expect(page.getByTestId("code-intro-overlay")).toHaveCount(0);
  await expect(page.getByTestId("hero-artifact-fallback")).toBeVisible();
  await expect(page.locator("#Home canvas")).toHaveCount(0);
  await expect.poll(() => page.evaluate(() => performance.getEntriesByType("resource").some(({ name }) => name.includes("HeroScene-")))).toBe(false);
});

test("WebGL unavailability falls back without affecting the Hero", async ({ page }) => {
  await page.addInitScript(() => {
    const getContext = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function getSafeContext(type, ...args) {
      return type === "webgl" || type === "webgl2" ? null : getContext.call(this, type, ...args);
    };
  });
  await page.goto("/");

  await expect(page.getByRole("heading", { level: 1, name: /frontend developer/i })).toBeVisible();
  await expect(page.getByTestId("hero-artifact-fallback")).toBeVisible();
  await expect(page.locator("#Home canvas")).toHaveCount(0);
});

test("mobile navigation opens, supports keyboard use, closes, and does not overflow", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 900 });
  await page.goto("/");

  await expect(page.getByTestId("code-intro-overlay")).toHaveClass(/code-core-intro--compact/);
  await expect(page.getByTestId("hero-artifact-fallback")).toBeVisible();
  await expect(page.getByTestId("code-intro-overlay")).toHaveCount(0);
  await expect(page.locator("#Home canvas")).toHaveCount(0);

  const menuButton = page.getByRole("button", { name: "Open navigation menu" });
  await menuButton.focus();
  await expect(menuButton).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.getByRole("button", { name: "Close navigation menu" })).toHaveAttribute("aria-expanded", "true");

  await page.getByRole("navigation", { name: "Primary navigation" }).getByRole("link", { name: /About$/ }).click();
  await expect(page.locator("#About")).toBeInViewport();
  await expect(page.getByRole("button", { name: "Open navigation menu" })).toHaveAttribute("aria-expanded", "false");
  await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth + 1)).toBe(true);
});
