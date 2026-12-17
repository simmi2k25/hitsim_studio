import { expect, test, type Page } from "@playwright/test";

/** Each test gets a fresh browser context, so browser storage starts empty. */

async function createInvitation(page: Page) {
  await page.goto("/dashboard/weddings/new?template=marigold-mandap");
  await expect(page.getByRole("radio", { name: /Marigold Mandap/ })).toBeChecked();
  await page.getByLabel("First name").fill("Rohan");
  await page.getByLabel("Second name").fill("Ishita");
  await page.getByLabel("Wedding date").fill("2027-11-20");
  await page.getByRole("button", { name: "Create invitation" }).click();
  await expect(page.getByRole("heading", { level: 1, name: "Rohan & Ishita" })).toBeVisible();
}

test("empty dashboard points to the designs", async ({ page }) => {
  await page.goto("/dashboard");
  await expect(page.getByRole("note")).toContainText("Preview mode");
  await expect(page.getByRole("heading", { name: "Start your first invitation" })).toBeVisible();
  await page.getByRole("link", { name: "Browse designs" }).first().click();
  await expect(page).toHaveURL(/\/explore$/);
});

test("new invitation form validates the names", async ({ page }) => {
  await page.goto("/dashboard/weddings/new?template=ivory-whisper");
  await page.getByRole("button", { name: "Create invitation" }).click();
  await expect(page.getByText("Add the first name")).toBeVisible();
  await expect(page.getByLabel("First name")).toBeFocused();
  await expect(page).toHaveURL(/\/new\?/);
});

test("create, fill in, design and delete an invitation", async ({ page }) => {
  await createInvitation(page);
  const overviewUrl = page.url();

  // Details
  await page.getByRole("link", { name: "Details", exact: true }).click();
  await page.getByLabel(/^Venue/).fill("Samode Haveli");
  await page.getByLabel("City").fill("Jaipur");
  await page.getByRole("button", { name: "Add family" }).click();
  await page.getByLabel("Label", { exact: true }).fill("Groom's family");
  await page.getByLabel("Names", { exact: true }).fill("Mr. & Mrs. Anil Mehta");
  await page.getByRole("button", { name: "Save changes" }).click();
  await expect(page.getByText("All changes saved.")).toBeVisible();

  // Events — validation, then quick add
  await page.getByRole("link", { name: "Events", exact: true }).click();
  await page.getByRole("button", { name: "+ Haldi" }).click();
  const form = page.getByRole("form", { name: "New function" });
  await expect(form.getByLabel("Name", { exact: true })).toHaveValue("Haldi");
  await expect(form.getByLabel("Date", { exact: true })).toHaveValue("2027-11-20"); // defaults to the wedding date
  await form.getByLabel("Venue", { exact: true }).fill("");
  await form.getByRole("button", { name: "Save function" }).click();
  await expect(form.getByText("Add the venue")).toBeVisible();
  await form.getByLabel("Venue", { exact: true }).fill("Courtyard");
  await form.getByLabel("Start time", { exact: true }).fill("10:30");
  await form.getByRole("button", { name: "Save function" }).click();
  await expect(page.getByRole("heading", { name: "Haldi" })).toBeVisible();
  await expect(page.getByText("10:30 AM")).toBeVisible();

  // Design — accent, hide a section, switch template
  await page.getByRole("link", { name: "Design", exact: true }).click();
  await page.getByRole("radio", { name: "Emerald" }).click();
  await expect(page.getByRole("radio", { name: "Emerald" })).toHaveAttribute("aria-checked", "true");
  await page.getByRole("switch", { name: "Show Contact the family" }).click();
  // The radio is visually hidden; people click the design thumbnail (its label).
  await page.locator("label").filter({ has: page.getByRole("radio", { name: /Jharokha Sunset/ }) }).click();
  await expect(page.getByRole("radio", { name: /Jharokha Sunset/ })).toBeChecked();
  await page.getByRole("tab", { name: /mobile/i }).click();
  const mobile = page.getByRole("region", { name: "Mobile website preview" });
  await expect(mobile.getByText("Haldi")).toBeVisible();
  await expect(mobile.getByRole("heading", { name: "Questions?" })).toHaveCount(0);

  // Persists across reloads (saved in the browser)
  await page.reload();
  await expect(page.getByRole("radio", { name: /Jharokha Sunset/ })).toBeChecked();
  await expect(page.getByRole("radio", { name: "Emerald" })).toHaveAttribute("aria-checked", "true");

  // Overview checklist reflects the work; then delete
  await page.goto(overviewUrl);
  await expect(page.getByRole("link", { name: /Venue and city/ }).getByLabel("Done")).toBeVisible();
  await expect(page.getByRole("link", { name: /At least one function/ }).getByLabel("Done")).toBeVisible();
  await page.getByRole("button", { name: "Delete", exact: true }).click();
  await page.getByRole("dialog").getByRole("button", { name: "Delete invitation" }).click();
  await expect(page).toHaveURL(/\/dashboard$/);
  await expect(page.getByRole("heading", { name: "Start your first invitation" })).toBeVisible();
});

test("an unknown invitation shows a helpful message", async ({ page }) => {
  await page.goto("/dashboard/weddings/does-not-exist");
  await expect(page.getByRole("heading", { name: /couldn.t find this invitation/i })).toBeVisible();
  await page.getByRole("link", { name: "Go to my invitations" }).click();
  await expect(page).toHaveURL(/\/dashboard$/);
});
