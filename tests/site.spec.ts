import { test, expect } from "@playwright/test";

test.describe("Mijana site", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/");
  });

  test("has RTL + Arabic title", async ({ page }) => {
    await expect(page.locator("html")).toHaveAttribute("dir", "rtl");
    await expect(page.locator("html")).toHaveAttribute("lang", "ar");
    await expect(page).toHaveTitle(/ميجانا/);
  });

  test("preloader hides", async ({ page }) => {
    await page.waitForTimeout(1500);
    const pl = page.locator("#preloader");
    await expect(pl).toBeHidden();
  });

  test("hero headline + CTAs visible", async ({ page }) => {
    await expect(page.locator("h1.hero-title")).toBeVisible();
    await expect(page.locator(".hero-cta a", { hasText: "احجز طاولة" })).toBeVisible();
  });

  test("trust rating cites Google", async ({ page }) => {
    await expect(page.locator(".trust-rating-text")).toContainText("خرائط قوقل");
    await expect(page.locator(".trust-rating-text")).toContainText("4.1");
  });

  test("all images load with real sources", async ({ page }) => {
    const imgs = page.locator("main img");
    const count = await imgs.count();
    expect(count).toBeGreaterThan(5);
    for (let i = 0; i < count; i++) {
      const src = await imgs.nth(i).getAttribute("src");
      expect(src).toMatch(/assets\/img\/mj-\d+\.jpg/);
      await expect(imgs.nth(i)).toHaveAttribute("alt", /.+/);
    }
  });

  test("no invented prices (حسب القائمة policy)", async ({ page }) => {
    const body = await page.locator("body").innerText();
    expect(body).not.toMatch(/\d+\s*(ريال|﷼|SAR)/);
  });

  test("gender-neutral copy (no احجزي / لكِ)", async ({ page }) => {
    const body = await page.locator("body").innerText();
    expect(body).not.toContain("احجزي");
    expect(body).not.toContain("لكِ");
    expect(body).not.toContain("اطلبي");
  });

  test("mobile menu is full-screen overlay", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.locator("#burger").click();
    const menu = page.locator("#mobileMenu");
    await expect(menu).toBeVisible();
    const box = await menu.boundingBox();
    expect(box!.width).toBeGreaterThanOrEqual(380);
    await expect(page.locator("#mobileClose")).toBeVisible();
    await page.locator("#mobileClose").click();
    await page.waitForTimeout(500);
    await expect(menu).toBeHidden();
  });

  test("reservation form builds WhatsApp link", async ({ page, context }) => {
    await page.locator("#rName").fill("أحمد");
    await page.locator("#rPhone").fill("0501234567");
    const popupPromise = context.waitForEvent("page");
    await page.locator("#reserveSubmit").click();
    const popup = await popupPromise;
    expect(popup.url()).toContain("wa.me/966532974000");
    expect(decodeURIComponent(popup.url())).toContain("ميجانا");
  });

  test("no horizontal scroll at 390px", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    const scrollW = await page.evaluate(() => document.documentElement.scrollWidth);
    expect(scrollW).toBeLessThanOrEqual(391);
  });

  test("floating FABs present", async ({ page }) => {
    await expect(page.locator(".fab-wa")).toHaveAttribute("href", /wa\.me\/966532974000/);
    await expect(page.locator(".fab-call")).toHaveAttribute("href", /tel:0532974000/);
    await expect(page.locator(".fab-map")).toBeVisible();
  });

  test("JSON-LD Restaurant with real rating", async ({ page }) => {
    const ld = await page.locator('script[type="application/ld+json"]').innerText();
    const data = JSON.parse(ld);
    expect(data["@type"]).toBe("Restaurant");
    expect(data.aggregateRating.ratingValue).toBe("4.1");
    expect(data.aggregateRating.reviewCount).toBe("2906");
  });
});
