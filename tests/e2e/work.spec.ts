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
        header.getByRole("link", { name: "Rayyan Ahmed home" }),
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
        header.getByRole("link", { name: "Rayyan Ahmed home" }),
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
      footer.getByRole("link", { name: "Rayyan Ahmed home" }),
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
