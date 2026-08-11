import { expect, test } from "@playwright/test";

const caseStudies = [
  { title: "SeaZone", path: "/work/seazone" },
  { title: "Meiskan Construction Marketplace Platform", path: "/work/meiskan" },
  { title: "POS Dashboard", path: "/work/pos-dashboard" },
];

test("featured work exposes all three case studies", async ({ page }) => {
  await page.goto("/#Portofolio");

  for (const project of caseStudies) {
    const projectHeading = page.getByRole("heading", { level: 3, name: project.title, exact: true });
    await expect(projectHeading).toBeVisible();
    await expect(page.getByRole("link", { name: `Read the ${project.title} case study` }).first()).toHaveAttribute("href", project.path);
  }
});

for (const project of caseStudies) {
  test(`${project.title} supports direct navigation`, async ({ page }) => {
    await page.goto(project.path);
    await expect(page.getByRole("heading", { level: 1, name: project.title, exact: true })).toBeVisible();
    await expect(page.locator("main h1")).toHaveCount(1);
    await expect(page.getByRole("link", { name: /selected work/i })).toHaveAttribute("href", "/#Portofolio");
    await expect(page.getByRole("link", { name: /start a conversation/i })).toHaveAttribute("href", "/#Contact");
    await expect(page.getByRole("navigation", { name: "Case study navigation" }).getByRole("link", { name: /next project/i })).toBeVisible();
  });
}

test("case-study return, contact, and next-project navigation work", async ({ page }) => {
  await page.goto("/work/seazone");
  await page.getByRole("link", { name: /selected work/i }).click();
  await expect(page).toHaveURL(/\/#Portofolio$/);
  await expect(page.getByRole("heading", { name: /selected work/i })).toBeVisible();

  await page.goto("/work/seazone");
  await page.getByRole("link", { name: /start a conversation/i }).click();
  await expect(page).toHaveURL(/\/#Contact$/);
  await expect(page.getByRole("heading", { name: /build something useful/i })).toBeVisible();

  await page.goto("/work/seazone");
  await page.getByRole("navigation", { name: "Case study navigation" }).getByRole("link", { name: /meiskan/i }).click();
  await expect(page).toHaveURL(/\/work\/meiskan$/);
});

test("unknown route renders 404 and allows navigation home", async ({ page }) => {
  await page.goto("/not-a-real-route");
  await expect(page.getByRole("heading", { level: 1, name: "404" })).toBeVisible();
  await expect(page.getByRole("heading", { name: /page not found/i })).toBeVisible();
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", "noindex, follow");

  await page.getByRole("link", { name: /back to home/i }).click();
  await expect(page).toHaveURL(/\/$/);
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", "index, follow");
});
