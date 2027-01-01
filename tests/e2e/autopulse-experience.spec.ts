import { expect, test } from "./fixtures";

test("the studio hero uses locally hosted reference assets and respects reduced motion", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/", { waitUntil: "networkidle" });
  const hero = page.getByRole("region", { name: "Precision for every drive." });
  await expect(hero).toBeVisible();
  await expect(hero.locator('img[data-studio-layer="car"]')).toHaveAttribute("src", /studio-car\.png/);
  await expect(hero.locator('img[data-studio-layer="background"]')).toHaveAttribute("src", /studio-background\.jpg/);
  await expect(hero.locator(".aa-ap-car")).toHaveCSS("animation-name", "none");
  await expect(page.locator('a[href="tel:+919349002038"]:visible')).toHaveCount(1);
  expect(await page.locator('img[src*="framerusercontent.com"]').count()).toBe(0);
  await hero.getByRole("link", { name: "Explore our services" }).click();
  await expect(page.locator(".aa-header")).toHaveClass(/is-scrolled/);
  const sectionOffset = () => page.evaluate(() => {
    const header = document.querySelector(".aa-header")!.getBoundingClientRect();
    const services = document.querySelector("#services")!.getBoundingClientRect();
    return services.top - header.bottom;
  });
  await expect.poll(sectionOffset).toBeGreaterThanOrEqual(0);
  await expect.poll(sectionOffset).toBeLessThanOrEqual(64);
});

test("the public photo directory leads directly to the selected service", async ({ page }) => {
  await page.goto("/", { waitUntil: "networkidle" });
  const scope = page.getByRole("region", { name: "Service directory" });
  await expect(scope.locator(".aa-svc-card")).toHaveCount(6);
  const card = scope.locator(".aa-svc-card", { hasText: "Car AC services" });
  await expect(card.locator("img")).toHaveCount(1);
  await expect(card.getByRole("link", { name: "Explore service" })).toHaveAttribute("href", "/services/car-ac-service/");
  await expect(scope.locator('a[href*="denting-painting"]')).toHaveCount(0);
  await card.getByRole("link", { name: "Explore service" }).click();
  await expect(page).toHaveURL(/\/services\/car-ac-service\/$/);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Car AC service and repair");
  await expect(page.locator('main a[href*="/contact/"]')).toHaveCount(0);
});

test("the hero keeps useful information visible without horizontal overflow", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  for (const width of [320, 390, 768, 1366, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/", { waitUntil: "networkidle" });
    const geometry = await page.evaluate(() => {
      const hero = document.querySelector(".aa-ap-hero")!;
      const heading = hero.querySelector("h1")!.getBoundingClientRect();
      const facts = hero.querySelector("dl")!.getBoundingClientRect();
      const container = hero.getBoundingClientRect();
      return {
        width: innerWidth,
        document: document.documentElement.scrollWidth,
        headingLeft: heading.left,
        headingRight: heading.right,
        factsBottom: facts.bottom,
        heroBottom: container.bottom,
      };
    });
    expect(geometry.document).toBeLessThanOrEqual(geometry.width + 1);
    expect(geometry.headingLeft).toBeGreaterThanOrEqual(0);
    expect(geometry.headingRight).toBeLessThanOrEqual(geometry.width);
    expect(geometry.factsBottom).toBeLessThanOrEqual(geometry.heroBottom);
  }
});
