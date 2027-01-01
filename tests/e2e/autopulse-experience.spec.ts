import { expect, test } from "./fixtures";

test("the cinematic opening keeps a local still when motion is reduced", async ({ page }) => {
  const movies: string[] = [];
  page.on("request", request => { if (/\.mp4(?:\?|$)/.test(request.url())) movies.push(request.url()); });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/", { waitUntil: "networkidle" });
  const hero = page.locator(".aa-film-hero");
  await expect(hero).toBeVisible();
  await expect(hero.locator("h1")).toContainText("In every detail.");
  const poster = hero.locator("img");
  await expect(poster).toHaveAttribute("src", /workshop-poster\.jpg/);
  await expect.poll(() => poster.evaluate(img => (img as HTMLImageElement).complete && (img as HTMLImageElement).naturalWidth > 0)).toBe(true);
  await expect(hero.locator("video")).not.toHaveAttribute("src", /.+/);
  expect(movies).toEqual([]);
  await expect(hero.getByRole("button", { name: "Play hero film" })).toBeVisible();
  await expect(page.locator('a[href="tel:+919349002038"]:visible')).toHaveCount(1);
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
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/", { waitUntil: "networkidle" });
  const scope = page.getByRole("region", { name: "Service directory" });
  await expect(scope.locator(".aa-svc-card")).toHaveCount(6);
  const card = scope.locator(".aa-svc-card", { hasText: "Car AC services" });
  await expect(card.locator("img")).toHaveCount(1);
  await expect(card.locator("p")).toHaveCount(0);
  await expect(card.getByRole("link", { name: "Explore service" })).toHaveAttribute("href", "/services/car-ac-service/");
  await expect(scope.locator('a[href*="denting-painting"]')).toHaveCount(0);
  await card.getByRole("link", { name: "Explore service" }).click();
  await expect(page).toHaveURL(/\/services\/car-ac-service\/$/);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Car AC service and repair");
  await expect(page.locator('main a[href*="/contact/"]')).toHaveCount(0);
});

test("the film and car gallery fit phones, tablets and desktop", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  for (const width of [320, 390, 768, 1366, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/", { waitUntil: "networkidle" });
    const geometry = await page.evaluate(() => {
      const hero = document.querySelector(".aa-film-hero")!;
      const heading = hero.querySelector("h1")!.getBoundingClientRect();
      const controls = hero.querySelector(".aa-film-bottom")!.getBoundingClientRect();
      const container = hero.getBoundingClientRect();
      const captions = [...document.querySelectorAll(".aa-car-caption")].map(element => element.getBoundingClientRect());
      return { width: innerWidth, document: document.documentElement.scrollWidth, headingLeft: heading.left, headingRight: heading.right, controlsBottom: controls.bottom, heroBottom: container.bottom, captionOverflow: captions.some(rect => rect.left < 0 || rect.right > innerWidth) };
    });
    expect(geometry.document).toBeLessThanOrEqual(geometry.width + 1);
    expect(geometry.headingLeft).toBeGreaterThanOrEqual(0);
    expect(geometry.headingRight).toBeLessThanOrEqual(geometry.width);
    expect(geometry.controlsBottom).toBeLessThanOrEqual(geometry.heroBottom);
    expect(geometry.captionOverflow).toBe(false);
  }
});

test("the film can be paused and remains paused when the visitor scrolls away and back", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/", { waitUntil: "networkidle" });
  const film = page.locator(".aa-hero-film");
  const supported = await film.evaluate(video => Boolean((video as HTMLVideoElement).canPlayType('video/mp4; codecs="avc1.42E01E"')));
  test.skip(!supported, "This browser build does not include H.264 decoding");
  await expect(page.getByRole("button", { name: "Pause hero film" })).toBeVisible();
  await page.getByRole("button", { name: "Pause hero film" }).click();
  await expect.poll(() => film.evaluate(video => (video as HTMLVideoElement).paused)).toBe(true);
  await page.locator("#services").scrollIntoViewIfNeeded();
  await page.locator(".aa-film-hero").scrollIntoViewIfNeeded();
  await expect(page.getByRole("button", { name: "Play hero film" })).toBeVisible();
  await expect.poll(() => film.evaluate(video => (video as HTMLVideoElement).paused)).toBe(true);
});

test("the poster remains visible when the film cannot load", async ({ page }) => {
  await page.route("**/*.mp4", request => request.abort("failed"));
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/", { waitUntil: "networkidle" });
  await expect(page.locator(".aa-hero-film")).toHaveAttribute("data-ready", "false");
  const poster = page.locator(".aa-film-poster");
  await expect.poll(() => poster.evaluate(img => (img as HTMLImageElement).complete && (img as HTMLImageElement).naturalWidth > 0)).toBe(true);
  await expect(page.locator(".aa-film-hero h1")).toBeVisible();
  await expect(page.getByRole("button", { name: "Play hero film" })).toBeVisible();
});
