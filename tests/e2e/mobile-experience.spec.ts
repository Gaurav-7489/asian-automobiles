import { expect, test } from "./fixtures";

const screens = [{ width: 320, height: 568 }, { width: 390, height: 844 }, { width: 768, height: 1024 }, { width: 1024, height: 768 }, { width: 844, height: 390 }];

for (const screen of screens) {
  test(`expandable navigation and static service grid at ${screen.width} × ${screen.height}`, async ({ page }, testInfo) => {
    test.skip(testInfo.project.name !== "mobile-chromium", "Touch viewport checks run once");
    await page.setViewportSize(screen);
    await page.emulateMedia({ reducedMotion: "no-preference" });
    await page.goto("/", { waitUntil: "networkidle" });
    await page.evaluate(() => document.fonts.ready);
    await page.getByRole("button", { name: "Open menu" }).click();
    const panel = page.getByRole("navigation", { name: "Expanded navigation" });
    const services = panel.getByRole("button", { name: /Services/ });
    const direct = (name: string) => panel.locator(".aa-mnav-list > li > a.aa-mnav-link", { hasText: name });
    await expect(services).toHaveAttribute("aria-expanded", "false");
    // Main pages are one tap away without opening a group.
    for (const name of ["Home", "About", "Spare Parts", "Contact"]) {
      await expect(direct(name)).toBeVisible();
    }
    // Collapsed group: zero height and inert, so its links are neither visible nor focusable.
    await expect(panel.locator(".aa-mnav-sub")).toHaveAttribute("inert", "");
    expect((await panel.locator(".aa-mnav-sub > div").boundingBox())!.height).toBeLessThan(1);
    const brand = page.locator(".aa-header .aa-brand");
    await brand.focus();
    await page.keyboard.press("Shift+Tab");
    await expect(panel.getByRole("link", { name: "Directions" })).toBeFocused();
    await page.keyboard.press("Tab");
    await expect(brand).toBeFocused();
    await panel.evaluate((element) => { element.scrollTop = 0; });
    if (screen.height >= 568) {
      const booking = await panel.getByRole("link", { name: "Book a service" }).boundingBox();
      expect(booking!.y + booking!.height, "The collapsed menu keeps booking fully visible").toBeLessThanOrEqual(screen.height);
    }
    await page.screenshot({ path: testInfo.outputPath("menu-collapsed.png") });
    await services.click();
    await expect(services).toHaveAttribute("aria-expanded", "true");
    await expect(panel.locator("#aa-menu-services-links a").first()).toBeVisible();
    await page.screenshot({ path: testInfo.outputPath("menu-expanded.png") });
    await expect(panel.locator("#aa-menu-services-links a")).toHaveCount(7);
    await expect(panel.locator("#aa-menu-services-links a span").first()).toHaveCSS("font-size", "17px");
    await expect(panel.getByRole("link", { name: "Book a service" })).toHaveCSS("color", "rgb(245, 245, 245)");
    for (const link of await panel.locator("#aa-menu-services-links a").all()) {
      await link.scrollIntoViewIfNeeded();
      await expect(link).toBeInViewport();
      const box = await link.boundingBox();
      expect(box!.x).toBeGreaterThanOrEqual(0);
      expect(box!.x + box!.width).toBeLessThanOrEqual(screen.width);
    }
    await services.click();
    await expect(services).toHaveAttribute("aria-expanded", "false");
    await direct("About").click();
    await expect(page).toHaveURL(/\/about\//);
    await expect(page.locator(".aa-header")).not.toHaveClass(/is-open/);
    await page.getByRole("button", { name: "Open menu" }).click();
    await page.keyboard.press("Escape");
    await expect(page.getByRole("button", { name: "Open menu" })).toBeFocused();
    expect(await page.evaluate(() => document.body.style.overflow)).not.toBe("hidden");

    await page.goto("/", { waitUntil: "networkidle" });
    const cards = page.locator(".aa-svc-card");
    await expect(cards).toHaveCount(6);
    // Static service directory: cards stay in normal flow and never overlap.
    await expect(cards.first()).toHaveCSS("position", "static");
    const boxes = [];
    for (const card of await cards.all()) boxes.push(await card.boundingBox());
    for (let index = 1; index < boxes.length; index++) {
      const previous = boxes[index - 1]!;
      const current = boxes[index]!;
      const overlaps = previous.x < current.x + current.width && current.x < previous.x + previous.width
        && previous.y < current.y + current.height && current.y < previous.y + previous.height;
      expect(overlaps, `Card ${index + 1} should not overlap card ${index}`).toBe(false);
    }
    // Columns: three on wide desktop, two on tablet, one on phones.
    const columns = await page.locator(".aa-svc-grid").evaluate((grid) => getComputedStyle(grid).gridTemplateColumns.split(" ").length);
    const expected = screen.width > 1000 ? 3 : screen.width > 620 ? 2 : 1;
    expect(columns, `Service grid columns at ${screen.width}px`).toBe(expected);
    await page.screenshot({ path: testInfo.outputPath("services-grid.png") });
    // The workshop section is trimmed on phones by design; the link must still exist.
    await expect(page.locator('a[href="/about/"]', { hasText: "More about us" })).toHaveCount(1);
    await page.emulateMedia({ reducedMotion: "reduce" });
    await expect(cards.first()).toHaveCSS("position", "static");
  });
}
