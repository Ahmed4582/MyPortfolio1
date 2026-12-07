import { expect, test } from "@playwright/test";

const caseStudies = [
  ["seazone", "SeaZone"],
  ["meiskan", "Meiskan"],
  ["pos-dashboard", "POS Dashboard"],
] as const;

test("archive filters are URL state", async ({ page }) => {
  await page.goto("/#work");
  const filters = page.getByRole("group", { name: "Filter archive" });
  await filters.getByRole("button", { name: "Commerce" }).click();
  await expect(page).toHaveURL(/filter=commerce/);
  await expect(filters.getByRole("button", { name: "Commerce" })).toHaveAttribute("aria-pressed", "true");
  await expect(page.getByRole("button", { name: "Muro Perfume" })).toBeVisible();
  await expect(page.getByRole("button", { name: "Lewa Al-Hawashem" })).toHaveCount(0);

  await page.goto("/?filter=multilingual");
  await expect(page.getByRole("button", { name: "Lewa Al-Hawashem" })).toBeVisible();
  await expect(page.getByRole("button", { name: "Muro Perfume" })).toHaveCount(0);
});

test("project dialog keeps focus through prev/next and restores it on close", async ({ page }) => {
  await page.goto("/#work");
  const trigger = page.getByRole("button", { name: "Event Management Platform" });
  await trigger.click();
  const dialog = page.getByRole("dialog", { name: "Event Management Platform" });
  await expect(dialog).toBeVisible();
  await expect(page).toHaveURL(/project=event-platform/);
  await expect(page.getByRole("button", { name: "Close project details" })).toBeFocused();

  await page.getByRole("button", { name: "Next project" }).click();
  await expect(page.getByRole("dialog", { name: "SeenSoal" })).toBeVisible();
  // Regression: focus used to fall back to <body> after switching projects.
  await expect(page.getByRole("button", { name: "Next project" })).toBeFocused();
  await page.keyboard.press("ArrowLeft");
  await expect(page.getByRole("dialog", { name: "Event Management Platform" })).toBeVisible();

  await page.keyboard.press("Escape");
  await expect(page.getByTestId("project-dialog")).not.toHaveAttribute("open");
  await expect(page).not.toHaveURL(/project=/);
  await expect(trigger).toBeFocused();
});

test("project dialogs are deep-linkable and only show public repositories", async ({ page }) => {
  await page.goto("/?project=caarbon");
  await expect(page.getByRole("dialog", { name: "Caarbon" })).toBeVisible();
  await expect(page.getByTestId("project-dialog").getByRole("link", { name: "Source" })).toHaveAttribute("href", "https://github.com/Ahmed4582/caarbon");

  await page.goto("/?project=seensoal");
  await expect(page.getByRole("dialog", { name: "SeenSoal" })).toContainText("private repository");
});

for (const [slug, title] of caseStudies) {
  test(`${title} case study is prerendered and renders`, async ({ page }) => {
    const html = await (await page.request.get(`/work/${slug}`)).text();
    expect(html).toContain(`<title>${title} — Frontend case study | Ahmed Naser</title>`);
    expect(html).toContain(`/images/og/${slug}.jpg`);

    await page.goto(`/work/${slug}`);
    await expect(page.getByRole("heading", { level: 1, name: title })).toBeVisible();
    await expect(page).toHaveTitle(`${title} — Frontend case study | Ahmed Naser`);
  });
}

test("case study navigation: next, back to work, contact", async ({ page }) => {
  await page.goto("/work/seazone");
  await page.getByRole("link", { name: /next case study/i }).click();
  await expect(page).toHaveURL(/\/work\/meiskan$/);
  await expect(page.getByRole("heading", { level: 1, name: "Meiskan" })).toBeVisible();

  await page.getByRole("link", { name: "Selected work" }).first().click();
  await expect(page).toHaveURL(/\/#work$/);
  await expect(page.locator("#work")).toBeInViewport();
});

test("unknown routes render 404 and old project URLs redirect", async ({ page }) => {
  await page.goto("/work/does-not-exist");
  await expect(page.getByRole("heading", { level: 1, name: /lost signal/i })).toBeVisible();

  await page.goto("/project/5");
  await expect(page).toHaveURL(/\/#work$/);
});
