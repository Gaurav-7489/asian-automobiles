import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "./fixtures";
import { routes, services } from "./routes";

test("six whole-card links follow the hero and reach their pages", async ({ page }) => {
  await page.goto("/");
  const cards = page.locator("#services .service-card");
  await expect(cards).toHaveCount(6);
  expect(await cards.evaluateAll((links) => links.map((a) => a.getAttribute("href")))).toEqual(services);
  await cards.nth(2).locator("img").click();
  await expect(page).toHaveURL(/car-ac-service/);
  await expect.poll(() => page.evaluate(() => scrollY)).toBe(0);
  await page.getByRole("link", { name: "Location & hours" }).click();
  await expect(page).toHaveURL(/contact\/\?service=car-ac-service/);
  await expect(page.getByRole("status")).toContainText("Car AC services");
});

test("reduced motion keeps content, selection and film control usable", async ({ page }) => {
  const movies: string[] = [];
  page.on("request", (request) => { if (request.url().endsWith(".mp4")) movies.push(request.url()); });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/", { waitUntil: "networkidle" });
  expect(await page.locator(".hero-stage").evaluate((el) => getComputedStyle(el).position)).toBe("relative");
  await expect(page.locator(".hero-car")).not.toHaveAttribute("style", /transform/);
  const suv = page.getByRole("button", { name: "SUV" });
  await suv.focus();
  await page.keyboard.press("Enter");
  await expect(suv).toHaveAttribute("aria-pressed", "true");
  await expect(page.locator(".vehicle").first()).toHaveClass(/is-active/);
  await expect(page.getByRole("button", { name: "Play film" })).toBeAttached();
  expect(movies).toEqual([]);
});

test("the film loads only on request, then plays and pauses", async ({ page }) => {
  await page.goto("/", { waitUntil: "networkidle" });
  await expect(page.locator("video")).not.toHaveAttribute("src", /./);
  await page.getByRole("button", { name: "Play film" }).click();
  await expect(page.locator("video")).toHaveAttribute("src", /workshop-film.*\.mp4/);
  // Playwright's Chromium may lack H.264; where it does, the button is removed and the poster stays.
  const h264 = await page.evaluate(() => document.createElement("video").canPlayType('video/mp4; codecs="avc1.42E01E"') !== "");
  if (h264) await page.getByRole("button", { name: "Pause film" }).click();
  await expect(page.locator(".film img")).toBeVisible();
});

test("content is visible without JavaScript", async ({ browser, baseURL }) => {
  const context = await browser.newContext({ javaScriptEnabled: false, baseURL });
  const page = await context.newPage();
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  await expect(page.locator("#services .service-card")).toHaveCount(6);
  await expect(page.locator(".hero-car img").last()).toBeVisible();
  await context.close();
});

test("navigation works by keyboard and restores focus on Escape", async ({ page }, testInfo) => {
  await page.goto("/", { waitUntil: "networkidle" });
  const mobile = testInfo.project.name.includes("mobile");
  const trigger = page.getByRole("button", { name: mobile ? "Open menu" : "Services", exact: true });
  await trigger.focus();
  await page.keyboard.press("Enter");
  const link = page.locator(mobile ? "#mobile-menu" : "#services-menu").getByRole("link", { name: "Tyre care" });
  await expect(link).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(link).toBeHidden();
  await expect(page.locator(mobile ? ".menu-toggle" : ".nav-services > button")).toBeFocused();
});

test("the map loads Google only after the visitor asks", async ({ page }) => {
  await page.goto("/contact/", { waitUntil: "networkidle" });
  await expect(page.locator("iframe")).toHaveCount(0);
  await page.getByRole("button", { name: /Show map/ }).click();
  await expect(page.locator('iframe[title="Map showing Asian Automobiles location"]')).toHaveAttribute("src", /google\.com\/maps\?q=.*Chennai.*output=embed/);
});

test("no detectable accessibility violations", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  for (const route of routes) {
    await page.goto(route, { waitUntil: "load" });
    const { violations } = await new AxeBuilder({ page }).analyze();
    expect(violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target).join(", ")}`), route).toEqual([]);
  }
});
