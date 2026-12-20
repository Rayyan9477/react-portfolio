import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const cases = [
  ["solace-ai", "Solace AI"],
  ["auto-apply-ai", "Auto Apply AI"],
  ["prism", "Prism"],
  ["medcodex", "MedCodex"],
  ["veridoc", "Veridoc"],
  ["usd-volatility-forecasting", "USD Volatility Forecasting MLOps"],
  ["qwen-image-lora", "Qwen-Image LoRA"],
  ["linkedin-mcp", "LinkedIn MCP"],
] as const;

test.beforeEach(({}, info) => {
  test.skip(
    info.project.name === "email-configured",
    "Work pages are independent of contact delivery.",
  );
});

test("homepage and work index expose all eight full case studies", async ({
  page,
  request,
}) => {
  await page.goto("/");
  const selected = page.getByRole("region", { name: "Selected work" });
  for (const [slug, name] of cases.slice(0, 4)) {
    await expect(
      selected.getByRole("link", { name, exact: true }),
    ).toHaveAttribute("href", `/work/${slug}/`);
  }
  await selected
    .getByRole("link", { name: "Browse all eight projects" })
    .click();
  await expect(page).toHaveURL(/\/work\/$/);
  await expect(
    page.getByRole("heading", { level: 1, name: "Work" }),
  ).toBeVisible();
  const solaceCard = page.getByRole("article").filter({ hasText: "Solace AI" });
  await expect(
    solaceCard.getByRole("list", { name: "Technology" }),
  ).toContainText("React Native");
  for (const [slug, name] of cases) {
    await expect(page.getByRole("link", { name, exact: true })).toHaveAttribute(
      "href",
      `/work/${slug}/`,
    );
  }
  await page.getByRole("link", { name: "Solace AI", exact: true }).click();
  await expect(
    page.getByRole("heading", { name: "Solace AI", level: 1 }),
  ).toBeVisible();
  await page.getByRole("link", { name: "Next case: Auto Apply AI" }).click();
  await expect(
    page.getByRole("heading", { name: "Auto Apply AI", level: 1 }),
  ).toBeVisible();
  expect((await request.get("/work/nonexistent/")).status()).toBe(404);
  const alias = await request.get("/work/prism?from=index", {
    maxRedirects: 0,
  });
  expect(alias.status()).toBe(308);
  expect(alias.headers().location).toBe("/work/prism/?from=index");
});

for (const [slug, name] of cases) {
  test(`${name} has a stable direct entry, keyboard skip and accessible reflow`, async ({
    page,
    request,
  }) => {
    const url = `/work/${slug}/`;
    const source = await request.get(url);
    expect(source.ok()).toBeTruthy();
    const html = await source.text();
    expect(html).toContain(`<title>${name} | Rayyan Ahmed</title>`);
    expect(html).toContain(`https://rayyan-portfolio-mu.vercel.app${url}`);
    expect(html).toContain(`<h1>${name}</h1>`);
    const errors: string[] = [];
    page.on("pageerror", (error) => errors.push(error.message));
    await page.setViewportSize({ width: 320, height: 800 });
    await page.goto(url);
    await expect(
      page.getByRole("heading", { level: 1, name, exact: true }),
    ).toBeVisible();
    await page.keyboard.press("Tab");
    await expect(
      page.getByRole("link", { name: "Skip to content" }),
    ).toBeFocused();
    await page.keyboard.press("Enter");
    await expect(page.getByRole("main")).toBeFocused();
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    ).toBe(true);
    if (["prism", "medcodex"].includes(slug)) {
      await expect(
        page.getByText("Private enterprise work", { exact: true }),
      ).toBeVisible();
      await expect(
        page.getByText("Synthetic example", { exact: true }),
      ).toBeVisible();
    }
    const accessibility = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"])
      .analyze();
    expect(accessibility.violations).toEqual([]);
    expect(errors).toEqual([]);
  });
}

test("interactive proof reveals the associated evidence", async ({ page }) => {
  await page.goto("/work/veridoc/");
  const field = page.getByRole("radio", { name: "Invoice total" });
  await page.getByRole("radio", { name: "Invoice number" }).focus();
  await page.keyboard.press("ArrowLeft");
  await expect(field).toBeChecked();
  await expect(field).toHaveAccessibleDescription(
    "$248.00 Bottom right · Page 1 · Total block",
  );
  await expect(
    page.getByRole("figure", { name: "EXAMPLE INVOICE" }),
  ).toBeVisible();
  await expect(
    page.getByText("Bottom right · Page 1 · Total block"),
  ).toBeVisible();
  await page.goto("/work/auto-apply-ai/");
  await page.getByText("Simulated result", { exact: true }).click();
  await expect(page.getByText(/No application was submitted/)).toBeVisible();
  await expect(
    page.getByText("Data Engineer · Sample Studio", { exact: true }),
  ).not.toBeVisible();
});

test("no JavaScript is needed to read a case or its evidence", async ({
  browser,
  baseURL,
}) => {
  const context = await browser.newContext({
    baseURL,
    javaScriptEnabled: false,
  });
  try {
    const page = await context.newPage();
    await page.goto("/");
    await page.getByRole("link", { name: "project case studies" }).click();
    await page.getByRole("link", { name: "Prism", exact: true }).click();
    await expect(
      page.getByRole("heading", { name: "Prism", level: 1 }),
    ).toBeVisible();
    await page.getByText("Calculation", { exact: true }).click();
    await expect(page.getByText("6 ÷ 120 = 5%", { exact: true })).toBeVisible();
    await page.getByText("Narrative", { exact: true }).click();
    await expect(
      page.getByText("5% of invoices were late", { exact: true }),
    ).toBeVisible();
    await page.getByRole("link", { name: "Next case: MedCodex" }).click();
    await expect(
      page.getByRole("heading", { name: "MedCodex", level: 1 }),
    ).toBeVisible();
  } finally {
    await context.close();
  }
});

test("work index passes automated accessibility checks", async ({ page }) => {
  await page.goto("/work/");
  const results = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"])
    .analyze();
  expect(results.violations).toEqual([]);
});

test("case navigation follows the same visual and keyboard order", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/work/solace-ai/");
  const navigation = page.getByRole("navigation", { name: "Case studies" });
  const previous = navigation.getByRole("link", { name: /Previous case/ });
  const next = navigation.getByRole("link", { name: /Next case/ });
  const allWork = navigation.getByRole("link", { name: "All work" });
  for (const width of [320, 1440]) {
    await page.setViewportSize({ width, height: 800 });
    await previous.focus();
    await page.keyboard.press("Tab");
    await expect(next).toBeFocused();
    await page.keyboard.press("Tab");
    await expect(allWork).toBeFocused();
    expect(
      await navigation.getByRole("link").evaluateAll((links) => {
        const [previousBox, nextBox, indexBox] = links.map((link) =>
          link.getBoundingClientRect(),
        );
        return indexBox.top >= Math.max(previousBox.bottom, nextBox.bottom);
      }),
    ).toBe(true);
  }
});

test("mobile case pagination labels align on the same top baseline", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  for (const slug of ["qwen-image-lora", "veridoc"]) {
    await page.goto(`/work/${slug}/`);
    const navigation = page.getByRole("navigation", { name: "Case studies" });
    const prevLabel = navigation
      .getByRole("link", { name: /Previous case/ })
      .locator("span");
    const nextLabel = navigation
      .getByRole("link", { name: /Next case/ })
      .locator("span");
    const prevBox = await prevLabel.boundingBox();
    const nextBox = await nextLabel.boundingBox();
    expect(prevBox).not.toBeNull();
    expect(nextBox).not.toBeNull();
    expect(Math.abs(prevBox!.y - nextBox!.y)).toBeLessThanOrEqual(1);
  }
});
