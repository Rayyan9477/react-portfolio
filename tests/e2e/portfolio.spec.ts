import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test.beforeEach(async ({ context }) => {
  await context.route("https://formspree.io/**", (route) => route.abort());
});

test("resume-led content, working navigation and no removed widgets", async ({
  page,
  request,
}) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (message) => {
    if (message.type() === "error") errors.push(message.text());
  });
  await page.goto("/");
  await expect(
    page.getByRole("heading", { name: "Rayyan Ahmed", exact: true }),
  ).toBeVisible();
  await expect(
    page.getByRole("button", { name: /Q&A|assistant/i }),
  ).toHaveCount(0);
  await expect(
    page.getByText(/testimonials|99\.05%|460\+|GSOC|eliminate mathematical/i),
  ).toHaveCount(0);
  await page
    .getByRole("navigation", { name: "Main navigation" })
    .getByRole("link", { name: "Work", exact: true })
    .click();
  await expect(page).toHaveURL(/#portfolio$/);
  await expect(
    page.getByRole("heading", { name: "Selected work" }),
  ).toBeInViewport();
  await page
    .getByRole("navigation", { name: "Main navigation" })
    .getByRole("link", { name: "Skills", exact: true })
    .click();
  await expect(page).toHaveURL(/#skills$/);
  await expect(
    page.getByRole("heading", { name: "From orchestration to operations." }),
  ).toBeInViewport();
  const resume = await request.get("/Rayyan_Ahmed_AI_Engineer_Resume.pdf");
  expect(resume.ok()).toBeTruthy();
  expect((await resume.body()).subarray(0, 4).toString()).toBe("%PDF");
  expect(errors).toEqual([]);
});

test("homepage accessibility scan includes the full draft fallback", async ({
  page,
}, info) => {
  // Axe's full-page scan exceeds the 30s default when several browsers run together.
  test.setTimeout(60_000);
  await page.route("https://formspree.io/f/**", (route) => route.abort());
  await page.goto("/");
  await fillContact(page);
  await page.getByLabel("Message", { exact: true }).fill("é".repeat(2500));
  await page
    .getByRole("button", { name: /Send message|Prepare email draft/ })
    .click();
  await expect(
    page.getByRole(
      info.project.name === "email-configured" ? "alert" : "status",
    ),
  ).toContainText("Copy the full draft");
  await expect(page.getByLabel("Email draft text")).toBeVisible();
  const result = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"])
    .analyze();
  expect(result.violations).toEqual([]);
});

test("legacy Skills bookmark scrolls to the toolkit after page load", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/#experience");
  await expect(
    page.getByRole("heading", { name: "From orchestration to operations." }),
  ).toBeInViewport();
});

test("native validation prevents empty submissions", async ({ page }) => {
  let deliveries = 0;
  await page.route("https://formspree.io/f/**", async (route) => {
    deliveries++;
    await route.abort();
  });
  await page.goto("/#contact");
  await page
    .getByRole("button", { name: /Send message|Prepare email draft/ })
    .click();
  await expect(page.getByLabel("Full name")).toBeFocused();
  expect(deliveries).toBe(0);
});

test("whitespace-only names and messages are rejected", async ({ page }) => {
  let deliveries = 0;
  await page.route("https://formspree.io/f/**", async (route) => {
    deliveries++;
    await route.abort();
  });
  await page.goto("/#contact");
  await fillContact(page);
  const name = page.getByLabel("Full name");
  const message = page.getByLabel("Message", { exact: true });
  const submit = page.getByRole("button", {
    name: /Send message|Prepare email draft/,
  });
  await name.fill("   ");
  await submit.click();
  await expect(name).toBeFocused();
  expect(await name.evaluate((field) => field.matches(":invalid"))).toBe(true);
  await name.fill("Portfolio reviewer");
  const email = page.getByLabel("Email address");
  await email.fill("   ");
  await submit.click();
  await expect(email).toBeFocused();
  await expect(email).toHaveValue("");
  expect(await email.evaluate((field) => field.matches(":invalid"))).toBe(true);
  await email.fill("  reviewer@example.com  ");
  await expect(email).toHaveValue("reviewer@example.com");
  await message.fill(" \n\t ");
  await submit.click();
  await expect(message).toBeFocused();
  expect(await message.evaluate((field) => field.matches(":invalid"))).toBe(
    true,
  );
  expect(deliveries).toBe(0);
});

test("mobile reflow, keyboard focus and reduced motion", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await expect(page.getByRole("img", { name: "Rayyan Ahmed" })).toBeVisible();
  await page.keyboard.press("Tab");
  await expect(
    page.getByRole("link", { name: "Skip to content" }),
  ).toBeFocused();
  await expect(
    page.getByRole("link", { name: "Skip to content" }),
  ).toBeInViewport();
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
  ).toBeTruthy();
  for (const width of [320, 375, 768, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await expect(page.getByRole("img", { name: "Rayyan Ahmed" })).toBeVisible();
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    ).toBeTruthy();
  }
});

async function fillContact(page: import("@playwright/test").Page) {
  await page.getByLabel("Full name").fill("Portfolio reviewer");
  await page.getByLabel("Email address").fill("reviewer@example.com");
  await page
    .getByLabel("Message", { exact: true })
    .fill("A test inquiry that must never be sent to a real recipient.");
}

test("unconfigured contact opens and copies a short draft without losing input", async ({
  page,
}, info) => {
  test.skip(info.project.name === "email-configured");
  await page.context().grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto("/#contact");
  await fillContact(page);
  const draftButton = page.getByRole("button", { name: "Prepare email draft" });
  await expect(draftButton).toBeVisible();
  await draftButton.click();
  await expect(page.getByRole("status")).toContainText("Your message is ready");
  await expect(
    page.getByRole("link", { name: "Open email draft" }),
  ).toHaveAttribute("href", /^mailto:rayyanahmed265@yahoo\.com\?subject=/);
  const draft = await page
    .getByRole("link", { name: "Open email draft" })
    .getAttribute("href");
  expect(new URL(draft!).searchParams.get("body")).toContain(
    "A test inquiry that must never be sent to a real recipient.",
  );
  await page.getByRole("button", { name: "Copy draft" }).click();
  await expect(page.getByRole("button", { name: "Copied" })).toBeVisible();
  await expect
    .poll(() =>
      page.evaluate(async () =>
        (await navigator.clipboard.readText()).replaceAll("\r\n", "\n"),
      ),
    )
    .toBe(
      "Name: Portfolio reviewer\nEmail: reviewer@example.com\n\nA test inquiry that must never be sent to a real recipient.",
    );
  await expect(page.getByLabel("Full name")).toHaveValue("Portfolio reviewer");
});

test("delivery failure retains input; retry success clears it", async ({
  page,
}, info) => {
  test.skip(info.project.name !== "email-configured");
  let attempts = 0;
  let submission: import("@playwright/test").Request | undefined;
  const firstResponse = Promise.withResolvers<void>();
  await page.route("https://formspree.io/f/**", async (route) => {
    attempts++;
    submission = route.request();
    if (attempts === 1) await firstResponse.promise;
    await route.fulfill({
      status: attempts === 1 ? 500 : 200,
      json: attempts === 1 ? { error: "Unavailable" } : { ok: true },
    });
  });
  await page.goto("/#contact");
  await fillContact(page);
  await page.getByLabel("Full name").fill("  Portfolio reviewer  ");
  const submit = page.locator('#contact button[type="submit"]');
  await expect(submit).toHaveText("Send message");
  await submit.focus();
  await page.keyboard.press("Enter");
  try {
    await expect(submit).toHaveText("Sending…");
    await expect(submit).toBeDisabled();
    await expect(submit).toBeFocused();
    await page.keyboard.press("Enter");
    await expect.poll(() => attempts).toBe(1);
  } finally {
    firstResponse.resolve();
  }
  await expect(page.getByRole("alert")).toContainText("could not be sent");
  await expect(submit).toBeFocused();
  await expect(page.getByLabel("Full name")).toHaveValue(
    "  Portfolio reviewer  ",
  );
  await page.keyboard.press("Enter");
  await expect(page.getByRole("status")).toContainText("Message sent");
  await expect(page.getByLabel("Full name")).toHaveValue("");
  expect(attempts).toBe(2);
  expect(submission?.url()).toBe("https://formspree.io/f/testformid");
  expect(submission?.method()).toBe("POST");
  expect(submission?.headers().accept).toBe("application/json");
  expect(submission?.postDataJSON()).toEqual({
    fullName: "Portfolio reviewer",
    email: "reviewer@example.com",
    message: "A test inquiry that must never be sent to a real recipient.",
  });
});

test("long email drafts preserve the entire message with a short link", async ({
  page,
}, info) => {
  const configured = info.project.name === "email-configured";
  await page.route("https://formspree.io/f/**", (route) =>
    route.fulfill({ status: 500, body: "Unavailable" }),
  );
  await page.goto("/#contact");
  await fillContact(page);
  const message = "é".repeat(5000);
  await page.getByLabel("Message", { exact: true }).fill(message);
  await page
    .getByRole("button", {
      name: configured ? "Send message" : "Prepare email draft",
      exact: true,
    })
    .click();
  await expect(page.getByRole(configured ? "alert" : "status")).toContainText(
    "Copy the full draft",
  );
  await expect(
    page.getByRole("link", { name: "Open email app" }),
  ).toHaveAttribute(
    "href",
    /^mailto:rayyanahmed265@yahoo\.com\?subject=[^&]{1,100}$/,
  );
  await expect(page.getByLabel("Email draft text")).toHaveValue(
    `Name: Portfolio reviewer\nEmail: reviewer@example.com\n\n${message}`,
  );
  await expect(page.getByLabel("Message", { exact: true })).toHaveValue(
    message,
  );
});

test("a stalled submission restores the draft without sending again", async ({
  page,
}, info) => {
  test.skip(info.project.name !== "email-configured");
  await page.clock.install();
  const releaseResponse = Promise.withResolvers<void>();
  let attempts = 0;
  await page.route("https://formspree.io/f/**", async (route) => {
    attempts++;
    await releaseResponse.promise;
    await route.fulfill({ json: { ok: true } });
  });
  await page.goto("/#contact");
  await fillContact(page);
  const submit = page.locator('#contact button[type="submit"]');
  await submit.focus();
  await page.keyboard.press("Enter");
  try {
    await expect.poll(() => attempts).toBe(1);
    await expect(submit).toBeDisabled();
    await page.clock.runFor(15_100);
    await expect(page.getByRole("alert")).toContainText(
      "We couldn’t confirm delivery",
    );
    await expect(submit).toBeEnabled();
    await expect(submit).toBeFocused();
    const message = page.getByLabel("Message", { exact: true });
    await expect(message).toBeEditable();
    await expect(message).toHaveValue(
      "A test inquiry that must never be sent to a real recipient.",
    );
    await expect(
      page.getByRole("link", { name: "Open email draft" }),
    ).toBeVisible();
    expect(attempts).toBe(1);
  } finally {
    releaseResponse.resolve();
  }
});

test("hero states the city and the stack without a job search claim", async ({
  page,
}) => {
  await page.goto("/");
  const focus = page.locator(".hero-focus");
  const city = (await page.locator(".location").innerText())
    .split(",")[0]
    .trim();
  await expect(focus).toBeVisible();
  await expect(focus).toHaveText(`${city} · LangGraph, RAG, and evaluation`);
  await expect(focus).not.toContainText(/open to|seeking|available/i);
});

test("social preview is a 1200 by 630 PNG", async ({ request }) => {
  const image = await request.get("/social-preview.png");
  expect(image.ok()).toBeTruthy();
  const body = await image.body();
  expect(body.subarray(0, 8).toString("hex")).toBe("89504e470d0a1a0a");
  expect(body.readUInt32BE(16)).toBe(1200);
  expect(body.readUInt32BE(20)).toBe(630);
});

test("navigation marks only the section in view", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  const nav = page.getByRole("navigation", { name: "Main navigation" });
  await expect(nav.locator("[aria-current='location']")).toHaveCount(0);
  await nav.getByRole("link", { name: "Experience", exact: true }).click();
  await expect(
    page.getByRole("heading", { name: "Experience, in practice." }),
  ).toBeInViewport();
  await expect(
    nav.getByRole("link", { name: "Experience", exact: true }),
  ).toHaveAttribute("aria-current", "location");
  await expect(
    nav.getByRole("link", { name: "Work", exact: true }),
  ).not.toHaveAttribute("aria-current", "location");
});

test("scrolling up from Contact restores the active section", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 1100 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  const nav = page.getByRole("navigation", { name: "Main navigation" });
  await nav.getByRole("link", { name: "Contact", exact: true }).click();
  await expect(
    nav.getByRole("link", { name: "Contact", exact: true }),
  ).toHaveAttribute("aria-current", "location");
  await page.locator("#skills").evaluate((section) => section.scrollIntoView());
  await expect(
    nav.getByRole("link", { name: "Skills", exact: true }),
  ).toHaveAttribute("aria-current", "location");
});

test("reselecting the current hash recovers after the scroll is interrupted", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.clock.install();
  await page.goto("/#contact");
  const nav = page.getByRole("navigation", { name: "Main navigation" });
  const contact = nav.getByRole("link", { name: "Contact", exact: true });
  const work = nav.getByRole("link", { name: "Work", exact: true });
  await expect(contact).toHaveAttribute("aria-current", "location");
  await page
    .locator("#portfolio")
    .evaluate((section) => section.scrollIntoView());
  await expect(work).toHaveAttribute("aria-current", "location");
  await contact.evaluate((link) => {
    (link as HTMLElement).click();
    document.getElementById("portfolio")?.scrollIntoView();
  });
  await expect(page).toHaveURL(/#contact$/);
  await page.clock.runFor(5_100);
  await expect(work).toHaveAttribute("aria-current", "location");
});

test("the current role is the only one marked current", async ({ page }) => {
  await page.goto("/#professional-experience");
  const current = page.locator(".role[data-current]");
  await expect(current).toHaveCount(1);
  await expect(current).toContainText("Nobility RCM");
  await expect(current).toContainText("Mar 2025 — Present");
});

test("copy email copies the address and keeps a single status", async ({
  page,
}) => {
  await page.context().grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto("/#contact");
  await page.getByRole("button", { name: "Copy email" }).click();
  await expect(page.getByRole("button", { name: "Copied" })).toBeVisible();
  await expect(page.getByRole("status")).toHaveText("Email address copied.");
  await expect
    .poll(() => page.evaluate(() => navigator.clipboard.readText()))
    .toBe("rayyanahmed265@yahoo.com");
  await expect(page.getByRole("status")).toHaveCount(1);
  await expect(page.getByRole("alert")).toHaveCount(0);
});

test("copy draft copies the current message and does not send it", async ({
  page,
}, info) => {
  await page.context().grantPermissions(["clipboard-read", "clipboard-write"]);
  const configured = info.project.name === "email-configured";
  let deliveries = 0;
  await page.route("https://formspree.io/f/**", async (route) => {
    deliveries++;
    await route.fulfill({ status: 500, body: "Unavailable" });
  });
  await page.goto("/#contact");
  await fillContact(page);
  const message = "é".repeat(5000);
  const messageField = page.getByLabel("Message", { exact: true });
  const prepareDraft = page.getByRole("button", {
    name: configured ? "Send message" : "Prepare email draft",
    exact: true,
  });
  const copyDraft = page.getByRole("button", { name: "Copy draft" });
  await messageField.fill(message);
  await prepareDraft.click();
  await expect(copyDraft).toBeVisible();
  const sent = deliveries;
  await copyDraft.click();
  await expect(page.getByRole("button", { name: "Copied" })).toBeVisible();
  await expect(page.getByRole("status")).toContainText("Email draft copied.");
  await expect
    .poll(() => page.evaluate(() => navigator.clipboard.readText()))
    .toContain(message);
  expect(deliveries).toBe(sent);
  await expect(page.getByRole("status")).toHaveCount(1);
  await expect(page.getByRole("alert")).toHaveCount(configured ? 1 : 0);

  const revision = "Revised draft: " + "ë".repeat(4900);
  await messageField.fill(revision);
  await prepareDraft.click();
  await expect(copyDraft).toBeVisible();
  const sentAfterEdit = deliveries;
  await copyDraft.click();
  await expect(page.getByRole("button", { name: "Copied" })).toBeVisible();
  await expect
    .poll(() => page.evaluate(() => navigator.clipboard.readText()))
    .toContain(revision);
  expect(deliveries).toBe(sentAfterEdit);
});

test("a denied clipboard leaves the address uncopied and adds no alert", async ({
  page,
}) => {
  await page.addInitScript(() => {
    Object.defineProperty(navigator, "clipboard", {
      configurable: true,
      value: {
        writeText: () => Promise.reject(new Error("denied")),
      },
    });
  });
  await page.goto("/#contact");
  await page.getByRole("button", { name: "Copy email" }).click();
  await expect(page.getByRole("button", { name: "Copy failed" })).toBeVisible();
  await expect(page.getByRole("status")).toHaveText(
    "Could not copy the email address.",
  );
  await expect(page.getByRole("status")).toHaveCount(1);
  await expect(page.getByRole("alert")).toHaveCount(0);
});

test("skip link stays hidden when scrolled on mobile and reveals only on keyboard focus", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");

  const skipLink = page.locator(".skip-link");
  for (const id of ["#portfolio", "#skills", "#contact"]) {
    await page.locator(id).evaluate((section) => section.scrollIntoView());
    const box = await skipLink.boundingBox();
    expect(box === null || box.y + box.height <= 0 || box.height <= 1).toBe(
      true,
    );
  }

  // Trigger programmatic focus (without keyboard focus-visible modality).
  await page.locator("#contact h2").click();
  await skipLink.evaluate((el) =>
    (el as HTMLElement).focus({ preventScroll: true }),
  );
  await expect(skipLink).toBeFocused();
  const focusedBox = await skipLink.boundingBox();
  expect(focusedBox === null || focusedBox.height <= 1).toBe(true);

  const contactLinks = await page
    .locator('#contact a[href^="mailto:"], #contact a[href*="linkedin"]')
    .evaluateAll((links) =>
      links.map((link) => {
        const rect = link.getBoundingClientRect();
        return {
          left: rect.left,
          right: rect.right,
          top: rect.top,
          bottom: rect.bottom,
        };
      }),
    );
  if (focusedBox) {
    for (const link of contactLinks) {
      const overlaps =
        focusedBox.x < link.right &&
        focusedBox.x + focusedBox.width > link.left &&
        focusedBox.y < link.bottom &&
        focusedBox.y + focusedBox.height > link.top;
      expect(overlaps).toBe(false);
    }
  }

  // Reload at the top and verify keyboard Tab reveals the skip link and Enter focuses #main.
  await page.goto("/");
  await page.keyboard.press("Tab");
  await expect(skipLink).toBeFocused();
  const tabBox = await skipLink.boundingBox();
  expect(tabBox).not.toBeNull();
  expect(tabBox!.height).toBeGreaterThanOrEqual(40);
  expect(tabBox!.y).toBeLessThanOrEqual(60);
  await page.keyboard.press("Enter");
  await expect(page.getByRole("main")).toBeFocused();
});
