import { expect, test } from "@playwright/test";

const publicPages = [
  { path: "/", heading: /every love story deserves/i },
  { path: "/explore", heading: /find your invitation/i },
  { path: "/templates/jharokha-sunset", heading: /jharokha sunset/i },
  { path: "/pricing", heading: /simple, one-time pricing/i },
  { path: "/how-it-works", heading: /four steps/i },
  { path: "/faq", heading: /frequently asked questions/i },
  { path: "/about", heading: /sense of occasion/i },
  { path: "/contact", heading: /we'd love to help/i },
  { path: "/legal/privacy", heading: /privacy policy/i },
];

for (const { path, heading } of publicPages) {
  test(`${path} is public and renders one h1`, async ({ page }) => {
    const res = await page.goto(path);
    expect(res?.status()).toBe(200);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(heading);
    await expect(page.getByRole("heading", { level: 1 })).toHaveCount(1);
  });
}

test("unknown template shows the not-found page and is never indexed", async ({ page }) => {
  // With Cache Components the shell streams first, so the HTTP status can be 200
  // (documented Next.js behaviour); the streamed not-found UI carries robots noindex.
  const res = await page.goto("/templates/does-not-exist");
  expect([200, 404]).toContain(res?.status());
  await expect(page.getByRole("heading", { name: /wandered off/i })).toBeVisible();
  expect(await page.locator('meta[name="robots"][content*="noindex"]').count()).toBeGreaterThan(0);
});

test("explore filters by category and shows an empty state", async ({ page }) => {
  await page.goto("/explore");
  await expect(page.getByText(/^14 designs/)).toBeVisible();

  await page.getByRole("group", { name: "Style" }).getByRole("link", { name: "Royal Wedding" }).click();
  await expect(page).toHaveURL(/category=royal/);
  await expect(page.getByText(/^2 designs/)).toBeVisible();
  await expect(page.getByRole("heading", { name: "Jharokha Sunset" })).toBeVisible();

  await page.getByRole("group", { name: "Tradition" }).getByRole("link", { name: "Muslim" }).click();
  await expect(page).toHaveURL(/tradition=muslim/);
  await expect(page.getByText(/^1 design/)).toBeVisible();
  await expect(page.getByRole("heading", { name: "Noor Nikah" })).toBeVisible();

  await page.goto("/explore?q=no-such-design-xyz");
  await expect(page.getByRole("heading", { name: /no designs match/i })).toBeVisible();
  await page.getByRole("link", { name: "Show all designs" }).click();
  await expect(page).toHaveURL(/\/explore$/);
});

test("template detail switches between invitation, mobile and desktop previews", async ({ page }) => {
  await page.goto("/templates/marigold-mandap");
  const tabs = page.getByRole("tablist", { name: "Preview type" });

  await tabs.getByRole("tab", { name: /mobile/i }).click();
  await expect(page.getByRole("region", { name: /mobile website preview/i })).toBeVisible();

  await tabs.getByRole("tab", { name: /desktop/i }).click();
  await expect(page.getByRole("region", { name: /desktop website preview/i })).toBeVisible();
  await expect(page.getByRole("region", { name: /mobile website preview/i })).toBeHidden();

  // RSVP in a preview is visibly disabled — nothing is published yet
  await expect(
    page.getByRole("region", { name: /desktop website preview/i }).getByRole("button", { name: "Send RSVP" }),
  ).toBeDisabled();
});

test("'Use this design' opens the editor with the design pre-selected", async ({ page }) => {
  await page.goto("/templates/blush-blossom");
  await page.getByRole("link", { name: "Use this design" }).click();
  await expect(page).toHaveURL(/\/dashboard\/weddings\/new\?template=blush-blossom/);
  await expect(page.getByRole("radio", { name: /Blush Blossom/ })).toBeChecked();
});

test("mobile menu opens and navigates", async ({ page, isMobile }) => {
  test.skip(!isMobile, "Mobile-only navigation");
  await page.goto("/");
  await page.getByLabel("Open menu").click();
  await page.getByRole("navigation", { name: "Mobile" }).getByRole("link", { name: "Pricing" }).click();
  await expect(page).toHaveURL(/\/pricing$/);
});
