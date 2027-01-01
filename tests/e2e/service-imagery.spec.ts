import { expect, test } from "./fixtures";

const route = "/services/car-service-maintenance/";

test("service imagery: the car hero loads alongside the original booking details", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto(route, { waitUntil: "networkidle" });
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Car service and maintenance in Irinjalakuda");
  const image = page.locator(".aa-service-hero-media img");
  await expect(image).toHaveAttribute("src", /car-profile\.jpg/);
  await expect.poll(() => image.evaluate(img => (img as HTMLImageElement).complete && (img as HTMLImageElement).naturalWidth > 0)).toBe(true);
  await expect(page.locator(".aa-v10-hero-actions").getByRole("link", { name: "Call to book a service" })).toHaveAttribute("href", "tel:+919349002038");
  await expect(page.locator(".aa-service-hero-media .aa-svc-photo")).toHaveCSS("animation-name", "none");
});

test("service imagery: each process choice shows its own related photo and description", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto(route, { waitUntil: "networkidle" });
  const steps = page.getByRole("list", { name: "Service process steps" });
  const preview = page.getByRole("region", { name: "Service process preview" });
  const scenes = [
    ["Call or message us", "mechanic-inspection"],
    ["Bring your car in", "hero-workshop"],
    ["Inspect and explain", "engine-bay"],
    ["Service", "oil-service"],
    ["Handover", "car-profile"],
  ];
  await expect(steps.getByRole("button")).toHaveCount(5);
  for (let index = 0; index < scenes.length; index++) {
    const [title, file] = scenes[index];
    const button = steps.getByRole("button").nth(index);
    await button.click();
    await expect(button).toHaveAttribute("aria-pressed", "true");
    await expect(preview.getByRole("heading")).toHaveText(title);
    const photo = preview.getByRole("img");
    await expect(photo).toHaveCount(1);
    await expect(photo).toHaveAttribute("src", new RegExp(`${file}\\.jpg`));
    await expect.poll(() => photo.evaluate(img => (img as HTMLImageElement).complete && (img as HTMLImageElement).naturalWidth > 0)).toBe(true);
    const duration = await preview.locator(".aa-process-scene.is-active").evaluate(el => parseFloat(getComputedStyle(el).transitionDuration));
    expect(duration).toBeLessThanOrEqual(.001);
  }
});

test("service imagery: photos and process choices fit narrow and wide screens", async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== "desktop-chromium", "The responsive matrix runs once");
  await page.emulateMedia({ reducedMotion: "reduce" });
  for (const width of [320, 390, 768, 1024, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto(route, { waitUntil: "networkidle" });
    await page.evaluate(() => document.fonts.ready);
    const issues = await page.evaluate(() => {
      const results: string[] = [];
      for (const element of document.querySelectorAll<HTMLElement>(".creative-heading, .aa-service-hero-media, .aa-photo-process, .aa-photo-process button, .aa-photo-process h3, .aa-photo-process p")) {
        const box = element.getBoundingClientRect();
        if (box.left < -1 || box.right > innerWidth + 1) results.push(`${element.className || element.tagName} extends outside the viewport`);
        if (element.scrollWidth > element.clientWidth + 2) results.push(`${element.tagName} clips its contents`);
      }
      if (document.documentElement.scrollWidth > innerWidth) results.push("The page scrolls horizontally");
      return results;
    });
    expect(issues, `Layout at ${width}px`).toEqual([]);
  }
});
