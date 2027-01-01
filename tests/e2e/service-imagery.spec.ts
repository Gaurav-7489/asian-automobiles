import { expect, test } from "./fixtures";

const route = "/services/car-service-maintenance/";

test("arrival photo loads before scrolling even when its image conversion is unavailable", async ({ page }) => {
  let conversionRequests = 0;
  await page.route("**/_next/image/**", async request => {
    if (new URL(request.request().url()).searchParams.get("url") === "/images/photos/hero-workshop.jpg") {
      conversionRequests++;
      await request.abort("failed");
    } else {
      await request.continue();
    }
  });
  await page.goto(route, { waitUntil: "networkidle" });
  const image = page.getByRole("group", { name: "Service process", exact: true }).locator("figure").first().locator("img");
  await expect(image).toHaveAttribute("src", "/images/photos/hero-workshop.jpg");
  await expect.poll(() => image.evaluate(img => (img as HTMLImageElement).complete && (img as HTMLImageElement).naturalWidth > 0)).toBe(true);
  expect(await page.evaluate(() => window.scrollY)).toBe(0);
  expect(conversionRequests).toBe(0);
  await image.scrollIntoViewIfNeeded();
  await expect(image).toBeInViewport();
});

test("service imagery: the car hero loads without repeated booking panels", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto(route, { waitUntil: "networkidle" });
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Car service and maintenance in Irinjalakuda");
  const image = page.locator(".aa-service-hero-media img");
  await expect(image).toHaveAttribute("src", /car-profile\.jpg/);
  await expect.poll(() => image.evaluate(img => (img as HTMLImageElement).complete && (img as HTMLImageElement).naturalWidth > 0)).toBe(true);
  await expect(page.locator(".aa-v10-hero-actions, .aa-v10-endcap, .aa-v10-service-connections")).toHaveCount(0);
  await expect(page.locator('main a[href*="/contact/"]')).toHaveCount(0);
  await expect(page.locator(".aa-service-hero-media .aa-svc-photo")).toHaveCSS("animation-name", "none");
});

test("service imagery: all four process photos remain unobstructed with captions below", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto(route, { waitUntil: "networkidle" });
  const process = page.getByRole("group", { name: "Service process", exact: true });
  const scenes = [
    ["Bring your car in", "hero-workshop"],
    ["Inspect & explain", "engine-bay"],
    ["Carry out the service", "oil-service"],
    ["Ready for handover", "car-profile"],
  ];
  await expect(process.locator("figure")).toHaveCount(4);
  for (const [index, [title, file]] of scenes.entries()) {
    const card = process.locator("figure").nth(index);
    await card.scrollIntoViewIfNeeded();
    await expect(card.getByRole("heading")).toHaveText(title);
    const image = card.getByRole("img");
    await expect(image).toHaveAttribute("src", new RegExp(`${file}\\.jpg`));
    await expect.poll(() => image.evaluate(img => (img as HTMLImageElement).complete && (img as HTMLImageElement).naturalWidth > 0)).toBe(true);
    const geometry = await card.evaluate(el => {
      const image = el.querySelector(".aa-photo-card-media")!.getBoundingClientRect();
      const caption = el.querySelector("figcaption")!;
      return { imageBottom: image.bottom, captionTop: caption.getBoundingClientRect().top, position: getComputedStyle(caption).position };
    });
    expect(geometry.captionTop).toBeGreaterThanOrEqual(geometry.imageBottom);
    expect(geometry.position).toBe("static");
    await expect(card.locator("figcaption p")).toHaveCount(0);
  }
  // Service-specific questions stay available without expanding paragraphs by default.
  const question = page.getByRole("button", { name: /How often should my car be serviced/ });
  await expect(question).toHaveAttribute("aria-expanded", "false");
  await question.click();
  await expect(question).toHaveAttribute("aria-expanded", "true");
  await expect(page.locator(".aa-motion-faq-answer")).toContainText("owner’s manual");
});

test("service imagery: every service has photos and fits narrow and wide screens", async ({ page }, testInfo) => {
  test.setTimeout(90_000);
  test.skip(testInfo.project.name !== "desktop-chromium", "The responsive matrix runs once");
  await page.emulateMedia({ reducedMotion: "reduce" });
  for (const path of [route, "/services/mechanical-repairs/", "/services/car-ac-service/", "/services/wheel-alignment-balancing/", "/services/tyre-care/", "/spare-parts/"]) {
    for (const width of [320, 390, 768, 1024, 1440]) {
      await page.setViewportSize({ width, height: 900 });
      await page.goto(path, { waitUntil: "domcontentloaded" });
      await page.evaluate(() => document.fonts.ready);
      await expect(page.locator(".aa-service-hero-media img")).toHaveCount(1);
      expect(await page.locator(".aa-photo-card").count()).toBeGreaterThanOrEqual(2);
      const issues = await page.evaluate(() => {
        const results: string[] = [];
        for (const el of document.querySelectorAll<HTMLElement>(".creative-heading, .aa-service-hero-media, .aa-photo-card, .aa-photo-card figcaption")) {
          const box = el.getBoundingClientRect();
          if (box.left < -1 || box.right > innerWidth + 1) results.push(`${el.className || el.tagName} extends outside the viewport`);
          if (el.scrollWidth > el.clientWidth + 2) results.push(`${el.tagName} clips its contents`);
        }
        if (document.documentElement.scrollWidth > innerWidth) results.push("The page scrolls horizontally");
        return results;
      });
      expect(issues, `${path} at ${width}px`).toEqual([]);
    }
  }
});
