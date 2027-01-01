import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "./fixtures";

test("the scrolled header is frosted, compact and keeps the mobile menu opaque", async ({ page }, testInfo) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/", { waitUntil: "networkidle" });
  await page.locator(".aa-ap-scroll").click();
  await page.evaluate(() => window.scrollBy(0, 260));
  const header = page.locator(".aa-header");
  const bar = header.locator(".aa-nav-main");
  await expect(header).toHaveClass(/is-scrolled/);
  await expect(bar).toHaveCSS("backdrop-filter", /blur\(/);
  const glass = await bar.evaluate(element => {
    const color = getComputedStyle(element).backgroundColor;
    const alpha = color.match(/^rgba\([^,]+,[^,]+,[^,]+,\s*([\d.]+)\)$/);
    return { alpha: alpha ? Number(alpha[1]) : 1, top: element.getBoundingClientRect().top };
  });
  expect(glass.alpha).toBeGreaterThan(.3);
  expect(glass.alpha).toBeLessThan(.9);
  expect(glass.top).toBeCloseTo(0, 0);
  const { violations } = await new AxeBuilder({ page }).include(".aa-nav-main").withRules(["color-contrast"]).analyze();
  expect(violations.flatMap(v => v.nodes.map(n => n.target.join(" ")))).toEqual([]);
  if (testInfo.project.name === "mobile-chromium") {
    await page.getByRole("button", { name: "Open menu" }).click();
    await expect(bar).toHaveCSS("background-color", "rgb(16, 16, 16)");
    await expect(page.getByRole("navigation", { name: "Expanded navigation" })).toBeVisible();
  } else {
    await header.getByRole("button", { name: "Services", exact: true }).click();
    const menu = page.locator("#aa-service-mega-menu");
    await expect(menu).toBeVisible();
    const bounds = (await menu.boundingBox())!;
    expect(bounds.x).toBeGreaterThanOrEqual(0);
    expect(bounds.x + bounds.width).toBeLessThanOrEqual(page.viewportSize()!.width);
    expect(bounds.y + bounds.height).toBeLessThanOrEqual(page.viewportSize()!.height);
  }
});

test("pointer movement gently changes the car view and reduced motion stops it", async ({ page }, testInfo) => {
  test.skip(testInfo.project.name === "mobile-chromium", "The phone keeps native touch scrolling");
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/", { waitUntil: "networkidle" });
  const image = page.locator('img[data-studio-layer="car"]');
  const stage = page.locator(".aa-ap-stage");
  const before = (await image.boundingBox())!;
  const bounds = (await stage.boundingBox())!;
  await page.mouse.move(bounds.x + bounds.width * .72, bounds.y + bounds.height * .68);
  await expect.poll(async () => Math.abs((await image.boundingBox())!.x - before.x)).toBeGreaterThan(1);
  expect(Math.abs((await image.boundingBox())!.x - before.x)).toBeLessThan(25);
  await expect(image).toHaveAttribute("src", /studio-car\.png/);
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(page.locator(".aa-ap-motion")).toHaveCSS("transform", "none");
});

test("all six service photographs load and remain still with reduced motion", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/", { waitUntil: "networkidle" });
  const photos = page.locator(".aa-svc-media img");
  await expect(photos).toHaveCount(6);
  for (const photo of await photos.all()) {
    await photo.scrollIntoViewIfNeeded();
    await expect.poll(() => photo.evaluate(img => (img as HTMLImageElement).complete && (img as HTMLImageElement).naturalWidth > 0)).toBe(true);
  }
  await expect(page.locator(".aa-svc-photo").first()).toHaveCSS("animation-name", "none");
  await expect(page.locator(".aa-svc-photo").first()).toHaveCSS("transform", "none");
});
