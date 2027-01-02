import { expect, test } from "./fixtures";
import { routes } from "./routes";

for (const route of routes) {
  test(`${route} renders cleanly, with every image decoded and no overflow`, async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (error) => errors.push(error.message));
    page.on("console", (message) => { if (message.type() === "error") errors.push(message.text()); });
    expect((await page.goto(route, { waitUntil: "load" }))!.status()).toBe(200);
    await expect(page.locator("h1")).toHaveCount(1);

    for (const width of [320, 390, 768, 1366, 1440]) {
      await page.setViewportSize({ width, height: 850 });
      expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth), `${route} at ${width}`).toBeLessThanOrEqual(0);
    }
    for (const image of await page.locator("img").all()) {
      await image.scrollIntoViewIfNeeded();
      await expect.poll(() => image.evaluate((el: HTMLImageElement) => el.complete && el.naturalWidth > 0), { message: await image.getAttribute("src") ?? "" }).toBe(true);
    }
    expect(errors).toEqual([]);
  });
}

test("Chennai facts only; no obsolete Kerala details, email or WhatsApp", async ({ request }) => {
  for (const route of routes) {
    const html = await (await request.get(route)).text();
    expect(html, route).not.toMatch(/Irinjalakuda|Kerala|Kattoor|Thrissur|93490|0480 2828167|asianautogarage|1996|wa\.me|mailto:/i);
    expect(html, route).toContain("Chennai");
    expect(html, route).not.toMatch(/tel:(?!07947128107)/);
  }
  const home = await (await request.get("/")).text();
  expect(home).toContain("Shop No. 6/16");
  expect(home).toContain("Monday – Sunday, 9:00 AM – 9:00 PM");
  expect(home).toContain('"dayOfWeek":["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"]');
});

test("no unverified claims", async ({ request }) => {
  for (const route of routes.filter((r) => r !== "/privacy-policy/")) {
    const html = (await (await request.get(route)).text()).toLowerCase();
    for (const banned of ["guarantee", "certified", "warranted", "insurance", "ceramic", "denting", "testimonial"]) {
      expect(html, `${banned} on ${route}`).not.toContain(banned);
    }
  }
});

test("unknown and unpublished routes are real 404s", async ({ page, request }) => {
  expect((await request.get("/services/denting-painting/")).status()).toBe(404);
  expect((await page.goto("/nope/"))!.status()).toBe(404);
  await expect(page.getByRole("link", { name: "Back to the homepage" })).toBeVisible();
});

test("retired URLs redirect permanently", async ({ request }) => {
  for (const [source, destination] of [
    ["/services/car-service/", "/services/car-service-maintenance/"],
    ["/services/car-ac-repair/", "/services/car-ac-service/"],
    ["/services/wheel-alignment/", "/services/wheel-alignment-balancing/"],
    ["/services/tyre-services/", "/services/tyre-care/"],
    ["/insurance/", "/services/"],
    ["/facilities/", "/about/"],
    ["/gallery/", "/about/"],
    ["/reviews/", "/"],
    ["/faq/", "/"],
    ["/book-service/", "/contact/"],
  ]) {
    const response = await request.get(source, { maxRedirects: 0 });
    expect(response.status(), source).toBe(308);
    expect(response.headers().location, source).toBe(destination);
  }
});
