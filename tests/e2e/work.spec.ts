import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const cases = [
  ["solace-ai", "Solace AI"],
  ["auto-apply-ai", "Auto Apply AI"],
  ["prism", "Prism"],
  ["medcodex", "MedCodex"],
  ["veridoc", "Veridoc"],
  ["usd-volatility-forecasting", "EUR/USD Volatility Forecasting MLOps"],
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
  await page.getByRole("link", { name: "Next case Auto Apply AI" }).click();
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
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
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
    await page.setViewportSize({ width: 1440, height: 1000 });
    await page.goto("/");
    await page.getByRole("link", { name: "project case studies" }).click();
    await page.getByRole("link", { name: "Prism", exact: true }).click();
    await expect(
      page.getByRole("heading", { name: "Prism", level: 1 }),
    ).toBeVisible();
    await expect(page.getByTestId("case-hero-meta")).toContainText(
      "AI Engineer · Nobility RCM",
    );

    const lineage = page.locator('[data-trace-layout="lineage"]');
    await expect(lineage).toBeVisible();
    await expect(lineage.locator("details")).toHaveCount(0);

    await expect(
      lineage.getByText("01 · Source counts", { exact: true }),
    ).toBeVisible();
    await expect(
      lineage.getByText("120 invoices · 6 late", { exact: true }),
    ).toBeVisible();
    await expect(
      lineage.getByText(
        "Two fictional counts used to illustrate governed metric lineage.",
        { exact: true },
      ),
    ).toBeVisible();
    await expect(
      lineage.getByText("02 · Deterministic calculation", { exact: true }),
    ).toBeVisible();
    await expect(
      lineage.getByText("6 ÷ 120 = 5%", { exact: true }),
    ).toBeVisible();
    await expect(
      lineage.getByText(
        "Calculated outside the LLM so numerator and denominator remain inspectable beside the result.",
        { exact: true },
      ),
    ).toBeVisible();
    await expect(
      lineage.getByText("03 · Grounded narrative", { exact: true }),
    ).toBeVisible();
    await expect(
      lineage.getByText("5% of invoices were late", { exact: true }),
    ).toBeVisible();
    await expect(
      lineage.getByText(
        "Narrative references the deterministic figure while both source counts stay directly inspectable in this trace.",
        { exact: true },
      ),
    ).toBeVisible();

    await expect(page.locator("body")).not.toContainText(/period and filters/i);
    await expect(page.locator("body")).not.toContainText(/reporting context/i);
    await expect(page.locator("body")).not.toContainText(/résumé/i);

    await expect(page.locator("#engineering")).toContainText(
      "I built Text-to-SQL-grounded retrieval and capability-aware MCP tool routing connecting models to governed financial data, paired with structured outputs, provenance tracking, evaluation gates, and human review.",
    );
    await expect(page.locator("#engineering")).toContainText(
      "Reduced recurring team financial analysis from hours to minutes at Nobility RCM. The baseline and measurement methodology are private.",
    );
    await expect(page.locator(".evidence-boundary")).toContainText(
      "The example uses fictional invoice counts and contains no client data. The Resume summary (PDF) records the project scope and outcome.",
    );

    await page.getByRole("link", { name: "Next case MedCodex" }).click();
    await expect(
      page.getByRole("heading", { name: "MedCodex", level: 1 }),
    ).toBeVisible();
  } finally {
    await context.close();
  }
});

test("medcodex pins fictional clinical quote visibly above distinct support-check and escalation panels without premature footnote reference", async ({
  browser,
  baseURL,
}) => {
  const context = await browser.newContext({
    baseURL,
    javaScriptEnabled: false,
  });
  try {
    const page = await context.newPage();
    await page.setViewportSize({ width: 1440, height: 1000 });
    await page.goto("/work/medcodex/");
    await page.evaluate(() => document.fonts.ready);

    await expect(page.getByTestId("case-hero-meta")).toContainText(
      "AI Engineer · Nobility RCM",
    );
    await expect(page.locator("#evidence-heading")).toHaveText(
      "Insufficient-support escalation path",
    );

    const gate = page.locator('[data-trace-layout="escalation-gate"]');
    await expect(gate).toBeVisible();
    await expect(gate.locator("details")).toHaveCount(0);

    await expect(
      gate.getByText("Pinned clinical note · Fictional, no patient records", {
        exact: true,
      }),
    ).toBeVisible();
    await expect(
      gate.getByText("“Follow-up visit. Procedure details unavailable.”", {
        exact: true,
      }),
    ).toBeVisible();
    await expect(
      gate.getByText(
        "Visit description is present, while procedure details remain unspecified.",
        { exact: true },
      ),
    ).toBeVisible();

    await expect(
      gate.getByText("Support check · Blocked", { exact: true }),
    ).toBeVisible();
    await expect(
      gate.getByText("Procedure detail missing", { exact: true }),
    ).toBeVisible();
    await expect(
      gate.getByText(
        "Consistency check detects that the clinical note lacks procedure documentation required to validate a candidate code.",
        { exact: true },
      ),
    ).toBeVisible();

    await expect(
      gate.getByText("Escalation · Abstain", { exact: true }),
    ).toBeVisible();
    await expect(
      gate.getByText("No billing code emitted", { exact: true }),
    ).toBeVisible();
    await expect(
      gate.getByText(
        "The unresolved case stays attached to the source note for human coder review. The example produces no billing code.",
        { exact: true },
      ),
    ).toBeVisible();

    await expect(page.locator("body")).not.toContainText(/résumé/i);
    await expect(page.locator("body")).not.toContainText(
      /The reported figure/i,
    );

    await expect(page.locator(".evidence-boundary")).toContainText(
      "The note is fictional and contains no patient records. Clinical correctness is outside the scope of this synthetic example; the ~40% metric in Engineering describes workflow efficiency only.",
    );
    await expect(page.locator("#engineering")).toContainText(
      "I built a LangGraph multi-agent workflow proposing ICD-10-CM, CPT, and HCPCS candidates validated against available references, with provider-agnostic routing, PHI masking, structured outputs, AI observability, and audit trail compliance.",
    );
    await expect(page.locator("#engineering")).toContainText(
      "Improved medical-coding workflow efficiency by approximately 40% at Nobility RCM, shifting the team from manual drafting to reviewing and refining AI-generated candidates. The measurement scope and method are private.",
    );

    for (const width of [1440, 390, 320]) {
      await page.setViewportSize({
        width,
        height: width === 1440 ? 1000 : width === 390 ? 844 : 800,
      });
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= window.innerWidth,
        ),
        `medcodex overflow check at ${width}px`,
      ).toBe(true);
    }
  } finally {
    await context.close();
  }
});

test("prism and medcodex differ structurally by layout attribute and DOM structure, not tint alone", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 1000 });

  await page.goto("/work/prism/");
  await page.evaluate(() => document.fonts.ready);
  const prismLineage = page.locator('[data-trace-layout="lineage"]');
  await expect(prismLineage).toBeVisible();
  await expect(
    page.locator('[data-trace-layout="escalation-gate"]'),
  ).toHaveCount(0);
  const prismStages = prismLineage.locator("li");
  await expect(prismStages).toHaveCount(3);
  const prismBoxes = await prismStages.evaluateAll((els) =>
    els.map((el) => {
      const r = el.getBoundingClientRect();
      return { x: r.x, y: r.y, width: r.width, height: r.height };
    }),
  );
  expect(Math.abs(prismBoxes[0].y - prismBoxes[1].y)).toBeLessThanOrEqual(2);
  expect(Math.abs(prismBoxes[1].y - prismBoxes[2].y)).toBeLessThanOrEqual(2);
  expect(prismBoxes[1].x).toBeGreaterThan(
    prismBoxes[0].x + prismBoxes[0].width,
  );
  expect(prismBoxes[2].x).toBeGreaterThan(
    prismBoxes[1].x + prismBoxes[1].width,
  );

  await page.goto("/work/medcodex/");
  await page.evaluate(() => document.fonts.ready);
  const gate = page.locator('[data-trace-layout="escalation-gate"]');
  await expect(gate).toBeVisible();
  await expect(page.locator('[data-trace-layout="lineage"]')).toHaveCount(0);
  const noteBox = await gate.locator('[data-gate-panel="note"]').boundingBox();
  const checkBox = await gate
    .locator('[data-gate-panel="check"]')
    .boundingBox();
  const escBox = await gate
    .locator('[data-gate-panel="escalation"]')
    .boundingBox();
  expect(noteBox).not.toBeNull();
  expect(checkBox).not.toBeNull();
  expect(escBox).not.toBeNull();
  expect(noteBox!.y + noteBox!.height).toBeLessThanOrEqual(checkBox!.y + 0.5);
  expect(Math.abs(checkBox!.y - escBox!.y)).toBeLessThanOrEqual(2);
  expect(escBox!.x).toBeGreaterThan(checkBox!.x + checkBox!.width);
  const splitWidth = escBox!.x + escBox!.width - checkBox!.x;
  expect(noteBox!.width).toBeGreaterThanOrEqual(splitWidth - 2);

  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/work/prism/");
  await page.evaluate(() => document.fonts.ready);
  const mobilePrismBoxes = await page
    .locator('[data-trace-layout="lineage"] li')
    .evaluateAll((els) =>
      els.map((el) => {
        const r = el.getBoundingClientRect();
        return { x: r.x, y: r.y, width: r.width, height: r.height };
      }),
    );
  expect(mobilePrismBoxes[1].y).toBeGreaterThanOrEqual(
    mobilePrismBoxes[0].y + mobilePrismBoxes[0].height - 1,
  );
  expect(mobilePrismBoxes[2].y).toBeGreaterThanOrEqual(
    mobilePrismBoxes[1].y + mobilePrismBoxes[1].height - 1,
  );
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= window.innerWidth,
    ),
  ).toBe(true);

  await page.goto("/work/medcodex/");
  await page.evaluate(() => document.fonts.ready);
  const mNoteBox = await page.locator('[data-gate-panel="note"]').boundingBox();
  const mCheckBox = await page
    .locator('[data-gate-panel="check"]')
    .boundingBox();
  const mEscBox = await page
    .locator('[data-gate-panel="escalation"]')
    .boundingBox();
  expect(mNoteBox).not.toBeNull();
  expect(mCheckBox).not.toBeNull();
  expect(mEscBox).not.toBeNull();
  expect(mCheckBox!.y).toBeGreaterThanOrEqual(
    mNoteBox!.y + mNoteBox!.height - 1,
  );
  expect(mEscBox!.y).toBeGreaterThanOrEqual(
    mCheckBox!.y + mCheckBox!.height - 1,
  );
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= window.innerWidth,
    ),
  ).toBe(true);
});

test("work index passes automated accessibility checks", async ({ page }) => {
  await page.goto("/work/");
  const results = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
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

test("header and footer match identically across home, work index, and all eight case studies", async ({
  page,
}) => {
  test.setTimeout(60_000);
  const routes = [
    { path: "/", mode: "home" as const },
    { path: "/work/", mode: "work" as const },
    ...cases.map(([slug]) => ({
      path: `/work/${slug}/`,
      mode: "work" as const,
    })),
  ];

  for (const { path, mode } of routes) {
    await page.goto(path);
    const header = page.locator("header.site-header");
    const nav = header.getByRole("navigation", { name: "Main navigation" });
    const navLinks = nav.getByRole("link");
    await expect(navLinks).toHaveText([
      "Work",
      "Experience",
      "Skills",
      "Contact",
    ]);

    if (mode === "home") {
      await expect(nav.getByRole("link", { name: "Work" })).toHaveAttribute(
        "href",
        "#portfolio",
      );
      await expect(
        nav.getByRole("link", { name: "Experience" }),
      ).toHaveAttribute("href", "#professional-experience");
      await expect(nav.getByRole("link", { name: "Skills" })).toHaveAttribute(
        "href",
        "#skills",
      );
      await expect(nav.getByRole("link", { name: "Contact" })).toHaveAttribute(
        "href",
        "#contact",
      );
      await expect(
        header.getByRole("link", { name: "rayyan.ai — Rayyan Ahmed home" }),
      ).toHaveAttribute("href", "#home");
    } else {
      await expect(nav.getByRole("link", { name: "Work" })).toHaveAttribute(
        "href",
        "/work/",
      );
      await expect(nav.getByRole("link", { name: "Work" })).toHaveAttribute(
        "aria-current",
        "page",
      );
      await expect(
        nav.getByRole("link", { name: "Experience" }),
      ).toHaveAttribute("href", "/#professional-experience");
      await expect(nav.getByRole("link", { name: "Skills" })).toHaveAttribute(
        "href",
        "/#skills",
      );
      await expect(nav.getByRole("link", { name: "Contact" })).toHaveAttribute(
        "href",
        "/#contact",
      );
      await expect(
        header.getByRole("link", { name: "rayyan.ai — Rayyan Ahmed home" }),
      ).toHaveAttribute("href", "/");
    }

    const resume = header.getByRole("link", { name: "Resume" });
    await expect(resume).toHaveAttribute(
      "href",
      "/Rayyan_Ahmed_AI_Engineer_Resume.pdf",
    );
    await expect(resume).toHaveAttribute("download", "");
    await expect(resume.locator('svg[aria-hidden="true"]')).toHaveCount(1);

    const footer = page.locator("footer.site-footer");
    await expect(
      footer.getByRole("link", { name: "rayyan.ai — Rayyan Ahmed home" }),
    ).toHaveAttribute("href", mode === "home" ? "#home" : "/");
    await expect(footer.getByText("© 2026 Rayyan Ahmed")).toBeVisible();
    const github = footer.getByRole("link", { name: "GitHub", exact: true });
    await expect(github).toHaveAttribute(
      "href",
      "https://github.com/Rayyan9477",
    );
    await expect(github).toHaveAttribute("target", "_blank");
    await expect(github).toHaveAttribute("rel", "noopener noreferrer");
    const linkedin = footer.getByRole("link", {
      name: "LinkedIn",
      exact: true,
    });
    await expect(linkedin).toHaveAttribute(
      "href",
      "https://www.linkedin.com/in/rayyan-ahmed9477/",
    );
    await expect(linkedin).toHaveAttribute("target", "_blank");
    await expect(linkedin).toHaveAttribute("rel", "noopener noreferrer");
    const contact = footer.getByRole("link", { name: "Contact", exact: true });
    await expect(contact).toHaveAttribute(
      "href",
      mode === "home" ? "#contact" : "/#contact",
    );
  }
});

test("provenance badge styles map strictly to epistemic type across all eight projects", async ({
  page,
}) => {
  const expected: Record<
    string,
    {
      type: "published" | "synthetic" | "illustrative";
      bg: string;
      border: string;
      color: string;
    }
  > = {
    "qwen-image-lora": {
      type: "published",
      bg: "rgb(16, 50, 41)",
      border: "rgb(52, 211, 153)",
      color: "rgb(209, 250, 229)",
    },
    prism: {
      type: "synthetic",
      bg: "rgb(46, 36, 20)",
      border: "rgb(234, 179, 8)",
      color: "rgb(254, 240, 138)",
    },
    medcodex: {
      type: "synthetic",
      bg: "rgb(46, 36, 20)",
      border: "rgb(234, 179, 8)",
      color: "rgb(254, 240, 138)",
    },
    veridoc: {
      type: "synthetic",
      bg: "rgb(46, 36, 20)",
      border: "rgb(234, 179, 8)",
      color: "rgb(254, 240, 138)",
    },
    "usd-volatility-forecasting": {
      type: "synthetic",
      bg: "rgb(46, 36, 20)",
      border: "rgb(234, 179, 8)",
      color: "rgb(254, 240, 138)",
    },
    "solace-ai": {
      type: "illustrative",
      bg: "rgb(28, 37, 65)",
      border: "rgb(147, 197, 253)",
      color: "rgb(219, 234, 254)",
    },
    "auto-apply-ai": {
      type: "illustrative",
      bg: "rgb(28, 37, 65)",
      border: "rgb(147, 197, 253)",
      color: "rgb(219, 234, 254)",
    },
    "linkedin-mcp": {
      type: "illustrative",
      bg: "rgb(28, 37, 65)",
      border: "rgb(147, 197, 253)",
      color: "rgb(219, 234, 254)",
    },
  };

  for (const [slug] of cases) {
    const spec = expected[slug];
    await page.goto(`/work/${slug}/`);
    const badge = page.locator("#evidence .provenance-badge");
    await expect(badge).toBeVisible();
    await expect(badge).toHaveAttribute("data-provenance", spec.type);
    await expect(badge).toHaveCSS("background-color", spec.bg);
    await expect(badge).toHaveCSS("border-top-color", spec.border);
    await expect(badge).toHaveCSS("color", spec.color);
  }
});

test("mobile work index fits first complete Solace AI card above fold and states an engineering decision", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/work/");

  await expect(page.locator(".work-card h3")).toHaveCount(8);
  await expect(page.locator(".work-card h4")).toHaveCount(0);

  const jumpLinks = page.locator(".work-jumps a");
  const jumpCount = await jumpLinks.count();
  expect(jumpCount).toBe(3);
  for (let i = 0; i < jumpCount; i++) {
    const jumpBox = await jumpLinks.nth(i).boundingBox();
    expect(jumpBox).not.toBeNull();
    expect(jumpBox!.height).toBeGreaterThanOrEqual(44);
  }

  const solaceCard = page.locator('.work-card[data-project="solace-ai"]');
  await expect(solaceCard).toBeVisible();
  await expect(solaceCard).toContainText("Public repository");
  await expect(solaceCard).not.toContainText("Public project");
  await expect(solaceCard).toContainText(
    "separating mood check-ins, journaling, and chat",
  );
  const tags = solaceCard.getByRole("list", { name: "Technology" });
  await expect(tags).toBeVisible();
  const cardBox = await solaceCard.boundingBox();
  const tagsBox = await tags.boundingBox();
  expect(cardBox).not.toBeNull();
  expect(tagsBox).not.toBeNull();
  expect(cardBox!.y + cardBox!.height).toBeLessThanOrEqual(844);
  expect(tagsBox!.y + tagsBox!.height).toBeLessThanOrEqual(844);

  await expect(
    page.locator('#enterprise .work-card[data-project="veridoc"]'),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", { level: 2, name: "Earlier repositories" }),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", { level: 2, name: "Earlier experiments" }),
  ).toHaveCount(0);
  const earlierRepos = page.locator("section").filter({
    has: page.getByRole("heading", {
      level: 2,
      name: "Earlier repositories",
    }),
  });
  for (const name of ["OCR App", "Speech Emotion Classification"]) {
    const repoLink = earlierRepos.getByRole("link", { name, exact: true });
    await expect(repoLink).toBeVisible();
    await expect(repoLink).toHaveAttribute("target", "_blank");
    await expect(repoLink).toHaveAttribute("rel", "noopener noreferrer");
  }
});

test("navigating to Skills or Contact from /work/ lands clear below mobile header", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/work/");

  await page
    .getByRole("navigation", { name: "Main navigation" })
    .getByRole("link", { name: "Skills", exact: true })
    .click();
  await expect(page).toHaveURL(/\/#skills$/);
  await expect
    .poll(async () => {
      const headerBox = await page.locator("header.site-header").boundingBox();
      const titleBox = await page.locator("#skills-title").boundingBox();
      return titleBox && headerBox
        ? titleBox.y - (headerBox.y + headerBox.height)
        : -1;
    })
    .toBeGreaterThanOrEqual(0);

  await page.goto("/work/");
  await page
    .getByRole("navigation", { name: "Main navigation" })
    .getByRole("link", { name: "Contact", exact: true })
    .click();
  await expect(page).toHaveURL(/\/#contact$/);
  await expect
    .poll(async () => {
      const headerBox = await page.locator("header.site-header").boundingBox();
      const headingBox = await page.locator("#contact h2").boundingBox();
      return headingBox && headerBox
        ? headingBox.y - (headerBox.y + headerBox.height)
        : -1;
    })
    .toBeGreaterThanOrEqual(0);
});

test("all eight case studies surface hero metadata, primary CTA, and evidence body on desktop and unclipped badge on mobile", async ({
  page,
}) => {
  test.setTimeout(60_000);

  const expectedContext: Record<string, string> = {
    "solace-ai": "Public repository",
    "auto-apply-ai": "Public repository",
    prism: "AI Engineer · Nobility RCM",
    medcodex: "AI Engineer · Nobility RCM",
    veridoc: "Open source",
    "usd-volatility-forecasting": "Open source",
    "qwen-image-lora": "Third prize · Qwen-Image LoRA Training Competition",
    "linkedin-mcp": "Open source",
  };

  for (const [slug] of cases) {
    const isPdf = slug === "prism" || slug === "medcodex";

    await page.setViewportSize({ width: 1440, height: 1000 });
    await page.goto(`/work/${slug}/`);
    await page.evaluate(() => document.fonts.ready);

    const meta = page.getByTestId("case-hero-meta");
    await expect(meta, `${slug} desktop meta`).toBeVisible();
    await expect(meta, `${slug} desktop context`).toContainText(
      expectedContext[slug],
    );
    await expect(
      meta.getByTestId("case-stack-pills"),
      `${slug} desktop stack pills`,
    ).toBeVisible();
    const primaryCta = meta.locator(".case-primary-source");
    await expect(primaryCta, `${slug} desktop primary CTA`).toBeVisible();
    await expect(
      primaryCta.locator('svg[aria-hidden="true"]'),
      `${slug} desktop primary CTA icon`,
    ).toHaveCount(1);
    if (isPdf) {
      await expect(primaryCta).toHaveText(/Resume summary \(PDF\)/);
      await expect(primaryCta).toHaveAttribute("download", "");
      await expect(primaryCta).not.toHaveAttribute("target");
      const sourceLink = page.locator("#sources a.text-link");
      await expect(sourceLink).toHaveCount(1);
      await expect(sourceLink).toHaveAttribute("download", "");
      await expect(sourceLink).not.toHaveAttribute("target");
      await expect(sourceLink.locator('svg[aria-hidden="true"]')).toHaveCount(
        1,
      );
      await expect(
        page.locator("#engineering").getByRole("heading", {
          level: 3,
          name: "Reported outcome",
        }),
      ).toBeVisible();
    } else {
      await expect(primaryCta).toHaveAttribute("href", /^https:\/\//);
      await expect(primaryCta).toHaveAttribute("target", "_blank");
      await expect(primaryCta).toHaveAttribute("rel", "noopener noreferrer");
    }

    const metaBox = await meta.boundingBox();
    expect(metaBox, `${slug} desktop meta box`).not.toBeNull();
    expect(
      metaBox!.y + metaBox!.height,
      `${slug} desktop meta bottom <= 1000`,
    ).toBeLessThanOrEqual(1000);

    const dKickerBox = await page
      .locator("#evidence .evidence-kicker")
      .boundingBox();
    const dHeadingBox = await page.locator("#evidence-heading").boundingBox();
    const dBadgeBox = await page
      .locator("#evidence .provenance-badge")
      .boundingBox();
    expect(dKickerBox, `${slug} desktop kicker box`).not.toBeNull();
    expect(dHeadingBox, `${slug} desktop heading box`).not.toBeNull();
    expect(dBadgeBox, `${slug} desktop badge box`).not.toBeNull();
    expect(
      dHeadingBox!.y,
      `${slug} desktop heading sits below kicker`,
    ).toBeGreaterThanOrEqual(dKickerBox!.y + dKickerBox!.height - 1);
    expect(
      dBadgeBox!.y,
      `${slug} desktop badge sits below heading`,
    ).toBeGreaterThanOrEqual(dHeadingBox!.y + dHeadingBox!.height - 1);

    if (slug === "qwen-image-lora") {
      const ddStyles = await page
        .locator(".model-inventory dd")
        .first()
        .evaluate((el) => {
          const style = getComputedStyle(el);
          return {
            fontFamily: style.fontFamily,
            fontVariantNumeric: style.fontVariantNumeric,
          };
        });
      expect(ddStyles.fontFamily).toMatch(/Instrument Sans/i);
      expect(ddStyles.fontVariantNumeric).toBe("tabular-nums");
    }

    const evidenceBody = page.getByTestId("evidence-body");
    await expect(evidenceBody, `${slug} desktop evidence body`).toBeVisible();
    const evidenceBodyBox = await evidenceBody.boundingBox();
    expect(evidenceBodyBox, `${slug} desktop evidence body box`).not.toBeNull();
    expect(
      evidenceBodyBox!.y,
      `${slug} desktop evidence body top <= 920`,
    ).toBeLessThanOrEqual(920);

    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(`/work/${slug}/`);
    await page.evaluate(() => document.fonts.ready);

    const breadcrumbLinks = page.locator(".work-case .breadcrumb a");
    const breadcrumbCount = await breadcrumbLinks.count();
    expect(breadcrumbCount, `${slug} mobile breadcrumb links`).toBe(2);
    for (let i = 0; i < breadcrumbCount; i++) {
      const crumbBox = await breadcrumbLinks.nth(i).boundingBox();
      expect(crumbBox, `${slug} mobile breadcrumb link ${i}`).not.toBeNull();
      expect(
        crumbBox!.height,
        `${slug} mobile breadcrumb link ${i} height >= 44`,
      ).toBeGreaterThanOrEqual(44);
    }

    const heading = page.locator("#evidence-heading");
    const badge = page.locator("#evidence .provenance-badge");
    await expect(heading, `${slug} mobile evidence heading`).toBeVisible();
    await expect(badge, `${slug} mobile provenance badge`).toBeVisible();

    const headingBox = await heading.boundingBox();
    const badgeBox = await badge.boundingBox();
    expect(headingBox, `${slug} mobile heading box`).not.toBeNull();
    expect(badgeBox, `${slug} mobile badge box`).not.toBeNull();
    expect(
      headingBox!.y + headingBox!.height,
      `${slug} mobile #evidence-heading bottom <= 844`,
    ).toBeLessThanOrEqual(844);
    expect(
      badgeBox!.y + badgeBox!.height,
      `${slug} mobile .provenance-badge bottom <= 844`,
    ).toBeLessThanOrEqual(844);
    expect(
      badgeBox!.y,
      `${slug} mobile badge sits below heading`,
    ).toBeGreaterThanOrEqual(headingBox!.y + headingBox!.height - 1);
  }
});

test("case study jump links match visible landmarks and tech pills stay in case-hero-meta across breakpoints", async ({
  page,
}) => {
  for (const width of [1440, 390]) {
    const height = width === 1440 ? 1000 : 844;
    await page.setViewportSize({ width, height });
    await page.goto("/work/qwen-image-lora/");
    await page.evaluate(() => document.fonts.ready);

    const jumps = page.getByRole("navigation", { name: "On this page" });
    await expect(jumps.getByRole("link")).toHaveText([
      "Evidence",
      "Engineering",
      "Sources",
    ]);
    await expect(page.locator("#evidence .evidence-kicker")).toHaveText(
      "Evidence",
    );

    await expect(
      page.locator(
        '[data-testid="case-hero-meta"] ul.tags[data-testid="case-stack-pills"]',
      ),
    ).toHaveCount(1);
    await expect(page.locator("#engineering .tags")).toHaveCount(0);

    const sourceLinks = page.locator("#sources a.text-link");
    const count = await sourceLinks.count();
    expect(count).toBeGreaterThan(0);
    for (let i = 0; i < count; i++) {
      await expect(sourceLinks.nth(i)).toHaveAttribute("target", "_blank");
      await expect(sourceLinks.nth(i)).toHaveAttribute(
        "rel",
        "noopener noreferrer",
      );
      await expect(
        sourceLinks.nth(i).locator('svg[aria-hidden="true"]'),
      ).toHaveCount(1);
    }
  }

  // Mobile jump link scroll clearance (reduced motion avoids false positive mid-smooth-scroll)
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/work/usd-volatility-forecasting/");
  await page.evaluate(() => document.fonts.ready);

  let previousLandingScroll = 0;
  for (const [label, target] of [
    ["Evidence", "#evidence"],
    ["Engineering", "#engineering"],
    ["Sources", "#sources"],
  ] as const) {
    await page.evaluate(() => window.scrollTo(0, 0));
    await page
      .getByRole("navigation", { name: "On this page" })
      .getByRole("link", { name: label, exact: true })
      .click();
    await expect(page).toHaveURL(new RegExp(`${target}$`));

    const metrics = await page.evaluate((selector) => {
      const header = document.querySelector("header.site-header")!;
      const section = document.querySelector(selector)!;
      const headerBox = header.getBoundingClientRect();
      const sectionBox = section.getBoundingClientRect();
      return {
        scrollY: window.scrollY,
        maxScroll:
          document.documentElement.scrollHeight -
          document.documentElement.clientHeight,
        headerBottom: headerBox.y + headerBox.height,
        sectionTop: sectionBox.y,
      };
    }, target);

    expect(
      metrics.scrollY,
      `${target} actually scrolled down from 0`,
    ).toBeGreaterThan(0);
    if (target === "#engineering" || target === "#sources") {
      expect(
        metrics.scrollY,
        `${target} scrolled further than prior section`,
      ).toBeGreaterThan(previousLandingScroll);
    }
    previousLandingScroll = metrics.scrollY;

    expect(
      metrics.sectionTop,
      `${target} clears sticky header bottom`,
    ).toBeGreaterThanOrEqual(metrics.headerBottom - 1);
    if (metrics.scrollY < metrics.maxScroll - 2) {
      expect(
        metrics.sectionTop,
        `${target} lands near top of viewport below header`,
      ).toBeLessThanOrEqual(metrics.headerBottom + 80);
    }
  }
});

test("veridoc radio highlight moves cleanly with 0px height delta across breakpoints, zero clipping, keyboard stability, and honest copy", async ({
  page,
  browser,
  baseURL,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/work/veridoc/");
  await page.evaluate(() => document.fonts.ready);

  await expect(page.locator("#evidence img")).toHaveCount(0);
  await expect(page.locator("#evidence-heading")).toHaveText(
    "Trace each field to its page region",
  );
  await expect(page.locator(".case-problem")).not.toContainText(/subtotal/i);
  await expect(page.locator("#engineering")).not.toContainText(/subtotal/i);

  const primaryCta = page.locator(
    '[data-testid="case-hero-meta"] .case-primary-source',
  );
  await expect(primaryCta).toContainText("GitHub repository");
  await expect(primaryCta).toHaveAttribute(
    "href",
    "https://github.com/Rayyan9477/Agentic-Document-Extraction-PDF",
  );
  await expect(page.locator("#sources a.text-link").first()).toContainText(
    "GitHub repository",
  );

  const measureGeometry = () =>
    page.evaluate(() => {
      const ev = document.querySelector("#evidence")!;
      const bnd = document.querySelector(".evidence-boundary")!;
      const evRect = ev.getBoundingClientRect();
      const bndRect = bnd.getBoundingClientRect();
      const activeDetail = document.querySelector(
        ".field-selector input:checked ~ .source-region span",
      );
      const detailLines = activeDetail
        ? (() => {
            const range = document.createRange();
            range.selectNodeContents(activeDetail);
            return range.getClientRects().length;
          })()
        : 0;
      return {
        scrollY: window.scrollY,
        evidenceHeight: Math.round(evRect.height * 100) / 100,
        evidenceBottom: evRect.bottom,
        boundaryBottom: bndRect.bottom,
        detailLines,
        overflowX: document.documentElement.scrollWidth > window.innerWidth,
        activeInFieldset: Boolean(
          document.activeElement?.closest("fieldset.evidence-controls"),
        ),
      };
    });

  const radios = [
    { name: "Invoice number", region: "header" },
    { name: "Issue date", region: "date" },
    { name: "Invoice total", region: "total" },
  ] as const;

  const viewports = [
    { width: 390, height: 844, label: "mobile 390x844" },
    { width: 820, height: 900, label: "tablet 820x900" },
    { width: 1440, height: 1000, label: "desktop 1440x1000" },
  ] as const;

  for (const vp of viewports) {
    await page.setViewportSize({ width: vp.width, height: vp.height });
    await page.goto("/work/veridoc/");
    await page.evaluate(() => document.fonts.ready);

    const fieldset = page.locator("fieldset.evidence-controls");
    const evidence = page.locator("#evidence");
    const boundary = page.locator(".evidence-boundary");

    const firstRadio = page.getByRole("radio", { name: radios[0].name });
    await firstRadio.evaluate((el) =>
      el.scrollIntoView({ block: "center", behavior: "instant" }),
    );
    await firstRadio.focus();
    await page.evaluate(
      () =>
        new Promise<void>((resolve) => requestAnimationFrame(() => resolve())),
    );
    await expect(firstRadio).toBeChecked();

    const initial = await measureGeometry();
    expect(initial.activeInFieldset, `${vp.label} focus in fieldset`).toBe(
      true,
    );
    expect(initial.overflowX, `${vp.label} no horizontal overflow`).toBe(false);
    expect(
      initial.boundaryBottom,
      `${vp.label} boundary unclipped`,
    ).toBeLessThanOrEqual(initial.evidenceBottom + 0.5);
    expect(initial.detailLines, `${vp.label} initial detail on 1 line`).toBe(1);

    for (const step of [radios[1], radios[2], radios[0]]) {
      await page.keyboard.press("ArrowRight");
      await expect(page.getByRole("radio", { name: step.name })).toBeChecked();
      await expect(page.locator(`[data-region="${step.region}"]`)).toHaveCSS(
        "background-color",
        "rgb(196, 225, 204)",
      );
      await expect(page.locator(`[data-region="${step.region}"]`)).toHaveCSS(
        "border-top-color",
        "rgb(52, 119, 100)",
      );

      for (const other of radios) {
        if (other.region !== step.region) {
          await expect(
            page.locator(`[data-region="${other.region}"]`),
          ).not.toHaveCSS("background-color", "rgb(196, 225, 204)");
        }
      }

      const current = await measureGeometry();
      expect(
        current.activeInFieldset,
        `${vp.label} ${step.name} keeps focus`,
      ).toBe(true);
      expect(current.scrollY, `${vp.label} ${step.name} ΔscrollY === 0`).toBe(
        initial.scrollY,
      );
      expect(
        current.evidenceHeight,
        `${vp.label} ${step.name} 0px .evidence height delta`,
      ).toBe(initial.evidenceHeight);
      expect(
        current.boundaryBottom,
        `${vp.label} ${step.name} boundary unclipped`,
      ).toBeLessThanOrEqual(current.evidenceBottom + 0.5);
      expect(
        current.detailLines,
        `${vp.label} ${step.name} detail on 1 line`,
      ).toBe(1);
      expect(
        current.overflowX,
        `${vp.label} ${step.name} no horizontal overflow`,
      ).toBe(false);
    }

    await expect(evidence).toBeVisible();
    await expect(fieldset).toBeVisible();
    await expect(boundary).toBeVisible();
  }

  const noJsContext = await browser.newContext({
    baseURL,
    javaScriptEnabled: false,
  });
  try {
    const noJsPage = await noJsContext.newPage();
    await noJsPage.setViewportSize({ width: 390, height: 844 });
    await noJsPage.goto("/work/veridoc/");
    await expect(noJsPage.locator("#evidence img")).toHaveCount(0);
    await expect(
      noJsPage.getByRole("radio", { name: "Invoice number" }),
    ).toBeChecked();
    await expect(noJsPage.locator('[data-region="header"]')).toHaveCSS(
      "background-color",
      "rgb(196, 225, 204)",
    );

    await noJsPage.locator('label[for="source-date"]').click();
    await expect(
      noJsPage.getByRole("radio", { name: "Issue date" }),
    ).toBeChecked();
    await expect(noJsPage.locator('[data-region="date"]')).toHaveCSS(
      "background-color",
      "rgb(196, 225, 204)",
    );

    await noJsPage.locator('label[for="source-total"]').click();
    await expect(
      noJsPage.getByRole("radio", { name: "Invoice total" }),
    ).toBeChecked();
    await expect(noJsPage.locator('[data-region="total"]')).toHaveCSS(
      "background-color",
      "rgb(196, 225, 204)",
    );
  } finally {
    await noJsContext.close();
  }
});

test("EUR/USD volatility chart renders drawn 0.25 threshold line, x-axis scale, Week 1-4 text statuses, and Prometheus/Grafana stack", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto("/work/usd-volatility-forecasting/");
  await page.evaluate(() => document.fonts.ready);

  await expect(
    page.getByRole("heading", {
      level: 1,
      name: "EUR/USD Volatility Forecasting MLOps",
    }),
  ).toBeVisible();

  const stackPills = page.getByTestId("case-stack-pills");
  for (const tech of [
    "XGBoost",
    "MLflow",
    "DVC",
    "Airflow",
    "FastAPI",
    "Prometheus",
    "Grafana",
  ]) {
    await expect(stackPills).toContainText(tech);
  }
  await expect(stackPills).not.toContainText(/\bLocal\b|\bHosted\b/);

  const evidence = page.locator("#evidence");
  await expect(evidence.locator("img")).toHaveCount(0);
  await expect(evidence.locator("meter")).toHaveCount(0);

  const caption = evidence.locator(".drift-figure figcaption");
  await expect(caption).toContainText("Example drift scores");
  await expect(caption).toContainText("0.15–0.25");
  await expect(caption).toContainText("0.25");

  const threshold = page.getByTestId("drift-threshold-line");
  await expect(threshold).toBeVisible();
  await expect(threshold).toContainText("0.25 threshold");

  const scale = evidence.locator(".drift-scale");
  for (const tick of ["0.00", "0.10", "0.20", "0.25", "0.30", "0.40"]) {
    await expect(scale).toContainText(tick);
  }

  const expectedWeeks = [
    {
      week: "Week 1",
      status: "0.08 · baseline",
      color: "rgb(116, 179, 116)",
      ratio: 0.2,
    },
    {
      week: "Week 2",
      status: "0.14 · baseline",
      color: "rgb(116, 179, 116)",
      ratio: 0.35,
    },
    {
      week: "Week 3",
      status: "0.18 · watch zone",
      color: "rgb(234, 179, 8)",
      ratio: 0.45,
    },
    {
      week: "Week 4",
      status: "0.31 · above threshold",
      color: "rgb(248, 113, 113)",
      ratio: 0.775,
    },
  ];

  const rows = evidence.locator(".drift-row");
  await expect(rows).toHaveCount(4);

  for (let i = 0; i < expectedWeeks.length; i++) {
    const spec = expectedWeeks[i];
    const row = rows.nth(i);
    await expect(row).toContainText(spec.week);
    await expect(row).toContainText(spec.status);
    const fill = row.locator(".drift-fill");
    await expect(fill).toHaveCSS("background-color", spec.color);
    const trackBox = await row.locator(".drift-track").boundingBox();
    const fillBox = await fill.boundingBox();
    expect(trackBox).not.toBeNull();
    expect(fillBox).not.toBeNull();
    expect(fillBox!.width / trackBox!.width).toBeCloseTo(spec.ratio, 2);
  }

  const thresholdGeometry = await page.evaluate(() => {
    const line = document.querySelector(
      '[data-testid="drift-threshold-line"]',
    )!;
    const track = document.querySelector(".drift-track")!;
    const lineBox = line.getBoundingClientRect();
    const trackBox = track.getBoundingClientRect();
    return {
      offsetRatio:
        (lineBox.left + lineBox.width / 2 - trackBox.left) / trackBox.width,
      rawLeftStyle: getComputedStyle(line).left,
      trackWidth: trackBox.width,
    };
  });
  expect(thresholdGeometry.offsetRatio).toBeCloseTo(0.625, 2);

  await expect(evidence.locator(".drift-track").first()).toHaveCSS(
    "border-top-color",
    "rgb(101, 116, 134)",
  );
  await expect(scale).toHaveCSS("border-top-color", "rgb(101, 116, 134)");

  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/work/usd-volatility-forecasting/");
  await page.evaluate(() => document.fonts.ready);
  await expect(page.getByTestId("drift-threshold-line")).toBeVisible();
  const mobileThresholds = page.locator(".drift-track-threshold");
  await expect(mobileThresholds).toHaveCount(4);
  for (let i = 0; i < 4; i++) {
    await expect(mobileThresholds.nth(i)).toBeVisible();
  }
  const mobileThresholdRatios = await page.evaluate(() => {
    const tracks = Array.from(document.querySelectorAll(".drift-track"));
    return tracks.map((track) => {
      const marker = track.querySelector(".drift-track-threshold")!;
      const trackBox = track.getBoundingClientRect();
      const markerBox = marker.getBoundingClientRect();
      return (
        (markerBox.left + markerBox.width / 2 - trackBox.left) / trackBox.width
      );
    });
  });
  expect(mobileThresholdRatios).toHaveLength(4);
  for (let i = 0; i < mobileThresholdRatios.length; i++) {
    expect(
      Math.abs(mobileThresholdRatios[i] - 0.625),
      `mobile threshold marker ${i} ratio ${mobileThresholdRatios[i]}`,
    ).toBeLessThanOrEqual(0.025);
  }
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= window.innerWidth,
    ),
  ).toBe(true);
});

test("auto apply renders zero-JS structured run sheet with explicit safety bar, paused review gate, and no draft over-claim", async ({
  browser,
  baseURL,
}) => {
  const context = await browser.newContext({
    baseURL,
    javaScriptEnabled: false,
  });
  try {
    const page = await context.newPage();
    await page.setViewportSize({ width: 1440, height: 1000 });
    await page.goto("/work/auto-apply-ai/");

    await expect(page.locator("#evidence-heading")).toHaveText(
      "Simulated application run sheet",
    );
    const runSheet = page.locator('[data-evidence-layout="run-sheet"]');
    await expect(runSheet).toBeVisible();
    await expect(runSheet.locator("details")).toHaveCount(0);

    const statusBar = runSheet.locator(".run-sheet-status");
    await expect(statusBar).toBeVisible();
    await expect(statusBar).toContainText(
      "Run mode: simulated (live mode off)",
    );
    await expect(statusBar).toContainText(
      "Submission status: No application was submitted",
    );

    const steps = runSheet.locator("ol.run-sheet-steps > li");
    await expect(steps).toHaveCount(4);

    await expect(steps.nth(0)).toContainText("01 · Discover");
    await expect(steps.nth(0)).toContainText("Fictional listing");
    await expect(steps.nth(0)).toContainText("Data Engineer · Sample Studio");
    await expect(steps.nth(0)).toContainText("no live job board visited");

    await expect(steps.nth(1)).toContainText("02 · Tailor");
    await expect(steps.nth(1)).toContainText("Preview only");
    await expect(steps.nth(1)).toContainText(
      "Draft stage modeled, not generated here",
    );
    await expect(steps.nth(1)).toContainText(
      "static preview generates no documents",
    );

    const pausedGate = steps.nth(2);
    await expect(pausedGate).toHaveAttribute("data-step-state", "paused");
    await expect(pausedGate).toContainText("03 · Review checkpoint");
    await expect(pausedGate).toContainText("Paused gate");
    await expect(pausedGate).toContainText("Stopped for human approval");
    await expect(pausedGate).toContainText("CAPTCHA/2FA handoff");
    await expect(pausedGate).toHaveCSS("border-left-color", "rgb(234, 179, 8)");
    await expect(pausedGate).toHaveCSS("background-color", "rgb(43, 34, 18)");

    await expect(steps.nth(3)).toContainText("04 · Simulated result");
    await expect(steps.nth(3)).toContainText("Status: simulated");
    await expect(steps.nth(3)).toContainText("No application was submitted");

    const expectedHeads = [
      "01 · Discover — Fictional listing",
      "02 · Tailor — Preview only",
      "03 · Review checkpoint — Paused gate",
      "04 · Simulated result — Status: simulated",
    ];
    for (let i = 0; i < expectedHeads.length; i++) {
      await expect(steps.nth(i).locator(".run-sheet-step-head")).toHaveText(
        expectedHeads[i],
      );
    }

    await expect(page.locator(".case-problem")).toContainText(
      "existing resume",
    );
    await expect(page.locator(".case-problem")).not.toContainText("résumé");

    await expect(page.locator("body")).not.toContainText(
      "Draft ready for inspection",
    );

    const engineering = page.locator("#engineering");
    await expect(engineering).toContainText(
      "I built a browser-use agent workflow",
    );
    await expect(engineering).toContainText("Bedrock routing");
    await expect(engineering).toContainText("FAISS retrieval");
    await expect(engineering).toContainText("WebSocket streaming");
    await expect(engineering).toContainText("CAPTCHA/2FA handoff");
    await expect(engineering).toContainText(
      "Run mode and application status stay separated by default",
    );

    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= window.innerWidth,
      ),
    ).toBe(true);

    await page.setViewportSize({ width: 390, height: 844 });
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= window.innerWidth,
      ),
    ).toBe(true);
  } finally {
    await context.close();
  }
});

test("linkedin mcp displays documented search_jobs contract, links Auto Apply AI, narrows copy, and avoids fixture meta-voice", async ({
  browser,
  baseURL,
}) => {
  const context = await browser.newContext({
    baseURL,
    javaScriptEnabled: false,
  });
  try {
    const page = await context.newPage();
    await page.setViewportSize({ width: 1440, height: 1000 });
    await page.goto("/work/linkedin-mcp/");
    await page.evaluate(() => document.fonts.ready);

    await expect(page.locator("#evidence-heading")).toHaveText(
      "Job-search MCP tool call",
    );
    await expect(page.locator("body")).not.toContainText(
      /related LinkedIn data/i,
    );
    await expect(page.locator(".work-deck")).toContainText(
      "An MCP server exposing structured LinkedIn job discovery through explicit tool schemas.",
    );

    const contract = page.locator('[data-evidence-layout="mcp-contract"]');
    await expect(contract).toBeVisible();

    const panels = contract.locator(".contract > section");
    await expect(panels).toHaveCount(2);
    await expect(panels.nth(0).locator("h3")).toHaveText(
      "Fixture request · documented input names",
    );
    await expect(panels.nth(0).locator("pre")).toContainText(
      '"tool": "search_jobs"',
    );
    await expect(panels.nth(0).locator("pre")).toContainText(
      '"keywords": "Data Engineer"',
    );
    await expect(panels.nth(0).locator("pre")).toContainText('"remote": true');

    await expect(panels.nth(1).locator("h3")).toHaveText(
      "Fixture result · simplified fictional listing",
    );
    await expect(panels.nth(1).locator("pre")).toContainText(
      '"title": "Data Engineer"',
    );
    await expect(panels.nth(1).locator("pre")).toContainText(
      '"employer": "Sample Studio"',
    );
    await expect(panels.nth(1).locator("pre")).toContainText('"remote": true');

    const reqBox = await panels.nth(0).boundingBox();
    const resBox = await panels.nth(1).boundingBox();
    expect(reqBox).not.toBeNull();
    expect(resBox).not.toBeNull();
    expect(Math.abs(reqBox!.y - resBox!.y)).toBeLessThanOrEqual(2);
    expect(resBox!.x).toBeGreaterThanOrEqual(reqBox!.x + reqBox!.width);

    const boundary = contract.locator(".contract-boundary");
    await expect(boundary).toBeVisible();
    await expect(boundary).toContainText("Workflow boundary");
    await expect(boundary).toContainText(
      "Discovery tool: LinkedIn MCP (read-only structured search)",
    );
    await expect(boundary).toContainText("Application workflow: Auto Apply AI");
    await expect(boundary.locator(".contract-boundary-flow p")).toHaveText(
      "Discovery tool: LinkedIn MCP (read-only structured search) → separate from Application workflow: Auto Apply AI",
    );
    await expect(
      boundary.locator(".contract-boundary-flow p"),
    ).not.toContainText("search)Application");

    const link = boundary.getByRole("link", { name: "See Auto Apply AI" });
    await expect(link).toHaveAttribute("href", "/work/auto-apply-ai/");
    await expect(link).toHaveClass(/text-link/);
    await expect(link.locator('svg[aria-hidden="true"]')).toHaveCount(1);
    const desktopLinkBox = await link.boundingBox();
    expect(desktopLinkBox).not.toBeNull();
    expect(desktopLinkBox!.height).toBeGreaterThanOrEqual(44);

    const engineering = page.locator("#engineering");
    await expect(engineering).toContainText("I built a Python MCP server");
    const whatIBuiltText = await engineering
      .locator(".case-notes > div")
      .nth(1)
      .locator("p")
      .innerText();
    expect(whatIBuiltText.match(/\bexplicit\b/gi) ?? []).toHaveLength(1);
    await expect(engineering).not.toContainText(/portfolio example/i);
    await expect(engineering).not.toContainText(/displayed fixture/i);
    await expect(engineering).not.toContainText(/The request uses/i);

    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= window.innerWidth,
      ),
    ).toBe(true);

    await page.setViewportSize({ width: 390, height: 844 });
    await page.evaluate(() => document.fonts.ready);
    const mobileLinkBox = await link.boundingBox();
    expect(mobileLinkBox).not.toBeNull();
    expect(mobileLinkBox!.height).toBeGreaterThanOrEqual(44);
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= window.innerWidth,
      ),
    ).toBe(true);

    await link.click();
    await expect(page).toHaveURL(/\/work\/auto-apply-ai\/$/);
    await expect(
      page.getByRole("heading", { level: 1, name: "Auto Apply AI" }),
    ).toBeVisible();
  } finally {
    await context.close();
  }
});

test("qwen-image lora renders 2x3 mobile stat grid without clipping, reconciles LoRA/DoRA, links HF comparisons, and bans placeholder images", async ({
  browser,
  baseURL,
}) => {
  const context = await browser.newContext({
    baseURL,
    javaScriptEnabled: false,
  });
  try {
    const page = await context.newPage();
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/work/qwen-image-lora/");
    await page.evaluate(() => document.fonts.ready);

    const evidence = page.locator("#evidence");
    await expect(evidence.locator("img")).toHaveCount(0);

    const modelCard = evidence.locator('[data-evidence-layout="model-card"]');
    await expect(modelCard).toBeVisible();

    const facts = modelCard.locator(".model-inventory > div");
    await expect(facts).toHaveCount(6);
    for (const metric of [
      "12,917",
      "40",
      "512 → 768",
      "1 × RTX 3090",
      "1.7 GB",
      "Qwen-Image-2512",
    ]) {
      await expect(modelCard.locator(".model-inventory")).toContainText(metric);
    }

    const boxes = await facts.evaluateAll((els) =>
      els.map((el) => {
        const r = el.getBoundingClientRect();
        return { x: r.x, y: r.y, width: r.width, height: r.height };
      }),
    );
    expect(Math.abs(boxes[0].y - boxes[1].y)).toBeLessThanOrEqual(2);
    expect(boxes[1].x).toBeGreaterThanOrEqual(boxes[0].x + boxes[0].width - 1);
    expect(boxes[2].y).toBeGreaterThan(boxes[0].y);
    expect(Math.abs(boxes[2].y - boxes[3].y)).toBeLessThanOrEqual(2);
    expect(boxes[2].x).toBeLessThan(boxes[3].x);
    expect(boxes[4].y).toBeGreaterThan(boxes[2].y);
    expect(Math.abs(boxes[4].y - boxes[5].y)).toBeLessThanOrEqual(2);
    expect(boxes[4].x).toBeLessThan(boxes[5].x);

    const ddStyles = await modelCard
      .locator(".model-inventory dd")
      .last()
      .evaluate((el) => {
        const style = getComputedStyle(el);
        return {
          sansToken: getComputedStyle(document.documentElement)
            .getPropertyValue("--sans")
            .trim(),
          fontFamily: style.fontFamily,
          fontVariantNumeric: style.fontVariantNumeric,
        };
      });
    expect(ddStyles.sansToken).toBe('"Instrument Sans", system-ui, sans-serif');
    expect(ddStyles.fontFamily).toMatch(/Instrument Sans/i);
    expect(ddStyles.fontVariantNumeric).toBe("tabular-nums");

    const hfLink = evidence.getByRole("link", {
      name: "View Base vs. Fine-Tune comparisons on Hugging Face",
    });
    await expect(hfLink).toHaveAttribute(
      "href",
      "https://huggingface.co/RayyanAhmed9477/qwen-image-2512-lora-advertisement#showcase-gallery",
    );
    await expect(hfLink).toHaveAttribute("target", "_blank");
    await expect(hfLink).toHaveAttribute("rel", "noopener noreferrer");
    await expect(hfLink.locator('svg[aria-hidden="true"]')).toHaveCount(1);
    const hfBox = await hfLink.boundingBox();
    expect(hfBox).not.toBeNull();
    expect(hfBox!.height).toBeGreaterThanOrEqual(44);

    const leaderboardLink = evidence.getByRole("link", {
      name: "View archived 3rd-prize leaderboard",
    });
    await expect(leaderboardLink).toHaveAttribute(
      "href",
      "https://github.com/Rayyan9477/Rayyan9477/blob/main/assets/achievements/qwen-image-third-prize-leaderboard.png",
    );
    await expect(leaderboardLink).toHaveAttribute("target", "_blank");
    await expect(leaderboardLink).toHaveAttribute("rel", "noopener noreferrer");
    await expect(
      leaderboardLink.locator('svg[aria-hidden="true"]'),
    ).toHaveCount(1);
    const lbBox = await leaderboardLink.boundingBox();
    expect(lbBox).not.toBeNull();
    expect(lbBox!.height).toBeGreaterThanOrEqual(44);

    const boundary = evidence.locator(".evidence-boundary");
    await expect(boundary).toContainText("directly.");
    const bounds = await page.evaluate(() => {
      const ev = document.querySelector("#evidence")!.getBoundingClientRect();
      const bnd = document
        .querySelector("#evidence .evidence-boundary")!
        .getBoundingClientRect();
      return {
        evidenceBottom: ev.bottom,
        evidenceHeight: ev.height,
        boundaryBottom: bnd.bottom,
        overflowX: document.documentElement.scrollWidth > window.innerWidth,
      };
    });
    expect(bounds.boundaryBottom).toBeLessThanOrEqual(
      bounds.evidenceBottom + 0.5,
    );
    expect(bounds.evidenceHeight).toBeLessThanOrEqual(844);
    expect(bounds.overflowX).toBe(false);

    const engineering = page.locator("#engineering");
    await expect(engineering).toContainText("I curated a 40-category");
    await expect(engineering).toContainText(
      "DoRA (Weight-Decomposed Low-Rank Adaptation, a LoRA variant)",
    );

    await page.setViewportSize({ width: 320, height: 800 });
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= window.innerWidth,
      ),
    ).toBe(true);
  } finally {
    await context.close();
  }
});

test("solace ai renders two-repository architecture map with honest AI/Chat scope, zero fake phone images, and no copy drift", async ({
  browser,
  baseURL,
}) => {
  const context = await browser.newContext({
    baseURL,
    javaScriptEnabled: false,
  });
  try {
    const page = await context.newPage();
    await page.setViewportSize({ width: 1440, height: 1000 });
    await page.goto("/work/solace-ai/");

    const evidence = page.locator("#evidence");
    await expect(evidence.locator("img")).toHaveCount(0);
    await expect(evidence.locator("details")).toHaveCount(0);
    await expect(page.locator("#evidence-heading")).toHaveText(
      "Two-repository wellbeing architecture",
    );

    const archMap = evidence.locator(
      '[data-evidence-layout="architecture-map"]',
    );
    await expect(archMap).toBeVisible();

    const mobileLayer = archMap.locator('[data-layer="mobile"]');
    await expect(mobileLayer).toBeVisible();
    await expect(mobileLayer).toContainText("Solace-AI-Mobile");
    await expect(mobileLayer).toContainText("React Native / TypeScript");
    await expect(mobileLayer.locator(".arch-layer-sep")).toHaveCount(1);
    await expect(mobileLayer.locator(".arch-layer-sep")).toBeVisible();
    for (const surface of [
      "Sign-in & onboarding",
      "Dashboard",
      "Mood",
      "Chat",
      "Journal",
      "Profile",
    ]) {
      await expect(mobileLayer).toContainText(surface);
    }
    await expect(mobileLayer).toContainText(
      "High-fidelity navigation and screens; several screens use sample data or varying integration levels as documented in the mobile repository.",
    );

    await expect(archMap.locator(".arch-connector")).toHaveText(
      "Separate repository boundary — no live backend connection in this preview",
    );

    const platformLayer = archMap.locator('[data-layer="platform"]');
    await expect(platformLayer).toBeVisible();
    await expect(platformLayer).toContainText("Solace-AI");
    for (const item of [
      "Service boundaries",
      "Storage & privacy considerations",
      "Testing",
    ]) {
      await expect(platformLayer).toContainText(item);
    }
    await expect(platformLayer).toContainText(
      "Chat is separated as its own surface alongside Mood and Journal; this portfolio preview has no live backend or model transcript and makes no claim of clinical efficacy.",
    );

    await expect(evidence.locator(".evidence-boundary")).toContainText(
      "makes no claim about clinical efficacy.",
    );
    await expect(page.locator("#engineering")).toContainText(
      "I separated the React Native client (sign-in, onboarding, Dashboard, Mood, Chat, Journal, Profile) from the platform repository documenting service boundaries, storage, privacy considerations, and testing.",
    );
    await expect(page.locator("body")).not.toContainText(/mobile project/i);

    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= window.innerWidth,
      ),
    ).toBe(true);

    for (const width of [390, 320]) {
      await page.setViewportSize({
        width,
        height: width === 390 ? 844 : 800,
      });
      await expect(mobileLayer).toBeVisible();
      await expect(platformLayer).toBeVisible();
      await expect(mobileLayer.locator(".arch-layer-sep")).toHaveCount(1);
      await expect(mobileLayer.locator(".arch-layer-sep")).toBeHidden();
      const titleSpanBox = await mobileLayer
        .locator(".arch-layer-title > span")
        .first()
        .boundingBox();
      const stackBox = await mobileLayer
        .locator(".arch-layer-stack")
        .boundingBox();
      expect(titleSpanBox).not.toBeNull();
      expect(stackBox).not.toBeNull();
      expect(stackBox!.y).toBeGreaterThanOrEqual(
        titleSpanBox!.y + titleSpanBox!.height - 1,
      );
      await expect(
        mobileLayer.locator(".arch-layer-stack .sr-only"),
      ).toHaveText("built with");
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= window.innerWidth,
        ),
      ).toBe(true);
    }
  } finally {
    await context.close();
  }
});
