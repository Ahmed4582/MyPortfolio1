import { expect, test } from "@playwright/test";

test("hero renders the identity and the generative field runs on desktop", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toHaveAccessibleName(/Ahmed Naser, Full-Stack Engineer · Frontend-focused\. Full-stack, frontend first\./);
  await expect(page.locator("main h1")).toHaveCount(1);
  await expect(page.getByTestId("signal-field")).toHaveAttribute("data-state", "running");
  await expect(page.getByRole("link", { name: "Selected work" })).toBeVisible();
});

test("reduced motion renders a single settled frame", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await expect(page.getByTestId("signal-field")).toHaveAttribute("data-state", "static");
});

test("primary navigation scrolls to every section and tracks the active one", async ({ page }) => {
  await page.goto("/");
  const nav = page.getByRole("navigation", { name: "Primary" });
  for (const [label, id] of [["Work", "work"], ["Approach", "approach"], ["Workflow", "workflow"], ["About", "about"], ["Contact", "contact"]] as const) {
    await nav.getByRole("link", { name: label, exact: true }).click();
    await expect(page.locator(`#${id}`)).toBeInViewport();
    await expect(page).toHaveURL(new RegExp(`#${id}$`));
  }
  await expect(nav.getByRole("link", { name: "Contact", exact: true })).toHaveAttribute("aria-current", "location");
});

test("anchors from the previous site version still land on the right section", async ({ page }) => {
  await page.goto("/#Portofolio");
  await expect(page.locator("#work")).toBeInViewport();
  await expect(page).toHaveURL(/#work$/);
});

test("command palette opens with the keyboard, searches and navigates", async ({ page }) => {
  await page.goto("/");
  await page.keyboard.press("Control+k");
  const palette = page.getByRole("combobox", { name: /search sections, projects and actions/i });
  await expect(palette).toBeFocused();
  await palette.fill("pos");
  await expect(page.getByRole("option").first()).toContainText("POS Dashboard");
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/\/work\/pos-dashboard$/);
  await expect(page.getByRole("heading", { level: 1, name: "POS Dashboard" })).toBeVisible();
});

test("command palette search is precise and Escape returns focus", async ({ page }) => {
  await page.goto("/");
  const trigger = page.getByRole("button", { name: "Open command palette" });
  await trigger.click();
  await page.getByRole("combobox").fill("rtl");
  await expect(page.getByRole("option", { name: /write an email/i })).toHaveCount(0);
  await expect(page.getByRole("option", { name: /seensoal/i })).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.getByTestId("command-palette")).not.toHaveAttribute("open");
  await expect(trigger).toBeFocused();
});

test("workflow tabs follow the WAI-ARIA keyboard pattern", async ({ page }) => {
  await page.goto("/#workflow");
  const spec = page.getByRole("tab", { name: /spec/i });
  await spec.focus();
  await page.keyboard.press("ArrowRight");
  await expect(page.getByRole("tab", { name: /plan/i })).toBeFocused();
  await expect(page.getByRole("tab", { name: /plan/i })).toHaveAttribute("aria-selected", "true");
  await page.keyboard.press("End");
  await expect(page.getByRole("tab", { name: /ship/i })).toHaveAttribute("aria-selected", "true");
  await expect(page.getByRole("tabpanel")).toContainText("build-stats.json");
});

test("measured section reports real build numbers within budget", async ({ page }) => {
  await page.goto("/#measured");
  const stats = await (await page.request.get("/build-stats.json")).json();
  expect(stats.initialJsKb).toBeLessThanOrEqual(stats.budgetKb);
  await expect(page.getByTestId("initial-js")).toContainText(String(stats.initialJsKb.toFixed(1)));
});
