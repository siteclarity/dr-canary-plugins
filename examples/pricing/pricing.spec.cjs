const { test, expect } = require("@playwright/test");
const { pathToFileURL } = require("node:url");
const { join } = require("node:path");

const fixture = pathToFileURL(join(__dirname, "pricing.html")).href;
const prices = { Monthly: "$20/mo", Biweekly: "$100/mo", Weekly: "$200/mo" };

for (const version of ["Before", "After"]) {
  test(version + " | Each price carries through to setup", async ({ page }) => {
    await page.goto(fixture);
    await page.getByRole("button", { name: version, exact: true }).click();
    for (const [plan, price] of Object.entries(prices)) {
      const row = page
        .locator(".plan")
        .filter({ has: page.getByText(plan, { exact: true }) });
      await expect(row.getByText(price, { exact: true })).toBeVisible();
      await row.getByRole("button").click();
      const setup = page.getByRole("region", {
        name: "Set up your first check",
      });
      await expect(
        setup.getByText(plan + " · " + price, { exact: true }),
      ).toBeVisible();
      await setup.getByRole("button", { name: "Back to plans" }).click();
    }
  });
}

test("Only the revised setup answers the delivery question", async ({
  page,
}) => {
  await page.goto(fixture);
  await page.getByRole("button", { name: "Choose monthly" }).click();
  const setup = page.getByRole("region", { name: "Set up your first check" });
  await expect(setup).toBeVisible();
  const promise = setup.getByText(
    "Example only. First report within 24 hours of setup.",
    {
      exact: true,
    },
  );
  await expect(promise).toBeHidden();
  await page.getByRole("button", { name: "After", exact: true }).click();
  await expect(promise).toBeVisible();
});

test("A moved plan choice needs the email step before the same price check", async ({
  page,
}) => {
  await page.goto(fixture);
  const choose = page.getByRole("button", { name: "Choose monthly" });
  await expect(choose).toBeVisible();
  await page
    .getByRole("button", { name: "Move plan selection behind email" })
    .click();
  await expect(choose).toHaveCount(0);
  await expect(page.locator("#first")).toHaveText("Blocked by email");
  await page.getByRole("button", { name: "Open simulated email link" }).click();
  await choose.click();
  await expect(page.locator("#selected")).toHaveText("Monthly · $20/mo");
  await expect(page.locator("#timing")).toHaveText("Missing");
  await page.getByRole("button", { name: "After", exact: true }).click();
  await expect(page.locator("#timing")).toHaveText("Shown");
  await page.getByRole("button", { name: "Restore the original path" }).click();
  await expect(choose).toBeVisible();
  await expect(page.locator("#timing")).toHaveText("Untested");
});

test("The prompt remains selectable when clipboard access is unavailable", async ({
  page,
}) => {
  await page.addInitScript(() =>
    Object.defineProperty(navigator, "clipboard", { value: undefined }),
  );
  await page.goto(fixture);
  await page.getByRole("button", { name: "Copy prompt" }).click();
  await expect(page.locator("#copied")).toContainText(
    "Copy the selected prompt",
  );
  const selected = await page.evaluate(() => window.getSelection().toString());
  expect(selected).toEqual(await page.locator("#prompt").innerText());
  expect(selected).toContain("Do not start a visit");
});
