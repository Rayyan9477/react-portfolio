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
    page.getByRole("heading", { name: "From orchestration to operations" }),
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
    .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
    .analyze();
  expect(result.violations).toEqual([]);
});

test("legacy Skills bookmark scrolls to the toolkit after page load", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/#experience");
  await expect(
    page.getByRole("heading", { name: "From orchestration to operations" }),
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
  const draftCallout = page.locator(
    '#contact .form-callout.form-callout-draft[data-status="draft"]',
  );
  await expect(draftCallout).toBeVisible();
  await expect(
    draftCallout.locator('.form-callout-header svg[aria-hidden="true"]'),
  ).toHaveCount(1);
  await expect(page.getByRole("status")).toContainText("Your message is ready");
  const draftActions = draftCallout.locator(".email-draft-actions");
  const copyDraftButton = draftActions.getByRole("button", {
    name: "Copy draft",
  });
  const openDraftLink = draftActions.getByRole("link", {
    name: "Open email draft",
  });
  await expect(openDraftLink).toHaveAttribute(
    "href",
    /^mailto:rayyanahmed265@yahoo\.com\?subject=/,
  );
  const copyDraftBox = await copyDraftButton.boundingBox();
  const openDraftBox = await openDraftLink.boundingBox();
  const viewportWidth = await page.evaluate(() => window.innerWidth);
  expect(copyDraftBox).not.toBeNull();
  expect(openDraftBox).not.toBeNull();
  expect(copyDraftBox!.x).toBeGreaterThanOrEqual(0);
  expect(openDraftBox!.x).toBeGreaterThanOrEqual(0);
  expect(copyDraftBox!.x + copyDraftBox!.width).toBeLessThanOrEqual(
    viewportWidth,
  );
  expect(openDraftBox!.x + openDraftBox!.width).toBeLessThanOrEqual(
    viewportWidth,
  );
  const actionsOverlap =
    copyDraftBox!.x < openDraftBox!.x + openDraftBox!.width &&
    copyDraftBox!.x + copyDraftBox!.width > openDraftBox!.x &&
    copyDraftBox!.y < openDraftBox!.y + openDraftBox!.height &&
    copyDraftBox!.y + copyDraftBox!.height > openDraftBox!.y;
  expect(actionsOverlap).toBe(false);
  if (viewportWidth >= 1000) {
    expect(Math.abs(copyDraftBox!.y - openDraftBox!.y)).toBeLessThanOrEqual(12);
  }
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= window.innerWidth,
    ),
  ).toBe(true);
  const draft = await openDraftLink.getAttribute("href");
  expect(new URL(draft!).searchParams.get("body")).toContain(
    "A test inquiry that must never be sent to a real recipient.",
  );
  await copyDraftButton.click();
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
      "I couldn’t confirm delivery",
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

test("hero states the stack without duplicating the city or adding a job search claim", async ({
  page,
}) => {
  await page.goto("/");
  const focus = page.locator(".hero-focus");
  const city = (await page.locator(".location").innerText())
    .split(",")[0]
    .trim();
  await expect(focus).toBeVisible();
  await expect(focus).toHaveText("LangGraph, RAG, and evaluation");
  await expect(focus).not.toContainText(city);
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
    page.getByRole("heading", { name: "Experience, in practice" }),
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
  const submitButton = page.locator('#contact button[type="submit"]');
  await expect(submitButton).toHaveText(
    configured ? "Try again" : "Prepare email draft",
  );
  await submitButton.click();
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
  await expect(skipLink).toHaveCSS("outline-offset", "2px");
  await expect(skipLink).toHaveCSS("white-space", "normal");
  const tabBox = await skipLink.boundingBox();
  expect(tabBox).not.toBeNull();
  expect(tabBox!.height).toBeGreaterThanOrEqual(40);
  expect(tabBox!.y).toBeLessThanOrEqual(60);
  await page.keyboard.press("Enter");
  await expect(page.getByRole("main")).toBeFocused();
});

test("contact ready state shows required marks, GitHub link, non-contradictory note, and non-external submit icon", async ({
  page,
}, info) => {
  await page.goto("/#contact");
  for (const [id, label] of [
    ["full-name", "Full name"],
    ["email", "Email address"],
    ["message", "Message"],
  ] as const) {
    const mark = page.locator(
      `.field-label:has(label[for="${id}"]) .required-mark`,
    );
    await expect(mark).toHaveText("*");
    await expect(mark).toHaveAttribute("aria-hidden", "true");
    const labelFontSize = await page
      .locator(`label[for="${id}"]`)
      .evaluate((el) => getComputedStyle(el).fontSize);
    await expect(mark).toHaveCSS("font-size", labelFontSize);
    const field = page.getByLabel(label, { exact: true });
    await expect(field).toBeVisible();
    await expect(field).toHaveAttribute("required", "");
  }

  const emailLink = page.locator(
    '#contact a[href="mailto:rayyanahmed265@yahoo.com"]',
  );
  await expect(
    emailLink.locator('svg line[x1="7"][y1="17"][x2="17"][y2="7"]'),
  ).toHaveCount(1);

  const contactLinks = page.locator("#contact .contact-links");
  const linkedinLink = contactLinks.getByRole("link", {
    name: "Connect on LinkedIn",
  });
  const githubLink = contactLinks.getByRole("link", {
    name: /View GitHub|GitHub/,
  });
  await expect(linkedinLink).toHaveAttribute(
    "href",
    "https://www.linkedin.com/in/rayyan-ahmed9477/",
  );
  await expect(linkedinLink).toHaveAttribute("target", "_blank");
  await expect(linkedinLink).toHaveAttribute("rel", "noopener noreferrer");
  await expect(
    linkedinLink.locator('svg line[x1="7"][y1="17"][x2="17"][y2="7"]'),
  ).toHaveCount(1);
  await expect(githubLink).toHaveAttribute(
    "href",
    "https://github.com/Rayyan9477",
  );
  await expect(githubLink).toHaveAttribute("target", "_blank");
  await expect(githubLink).toHaveAttribute("rel", "noopener noreferrer");
  await expect(
    githubLink.locator('svg line[x1="7"][y1="17"][x2="17"][y2="7"]'),
  ).toHaveCount(1);

  const copyButton = page.getByRole("button", { name: "Copy email" });
  const emailBox = await emailLink.boundingBox();
  const copyBox = await copyButton.boundingBox();
  const viewportWidth = await page.evaluate(() => window.innerWidth);
  expect(emailBox).not.toBeNull();
  expect(copyBox).not.toBeNull();
  expect(emailBox!.x + emailBox!.width).toBeLessThanOrEqual(viewportWidth - 20);
  expect(copyBox!.x + copyBox!.width).toBeLessThanOrEqual(viewportWidth - 20);
  const overlaps =
    emailBox!.x < copyBox!.x + copyBox!.width &&
    emailBox!.x + emailBox!.width > copyBox!.x &&
    emailBox!.y < copyBox!.y + copyBox!.height &&
    emailBox!.y + emailBox!.height > copyBox!.y;
  expect(overlaps).toBe(false);

  const note = page.locator("#contact-note");
  if (info.project.name === "email-configured") {
    await expect(note).toHaveText(
      "Messages are sent via Formspree. Please avoid sharing sensitive information.",
    );
  } else {
    await expect(note).toContainText(
      "Prepare a draft to copy or open in your email app.",
    );
  }

  const submit = page.locator('#contact button[type="submit"]');
  await expect(
    submit.locator('svg line[x1="5"][y1="12"][x2="19"][y2="12"]'),
  ).toHaveCount(1);
  await expect(
    submit.locator('svg line[x1="7"][y1="17"][x2="17"][y2="7"]'),
  ).toHaveCount(0);
  await expect(page.locator("#contact .form-callout")).toHaveCount(0);
  await expect(page.getByRole("status")).toHaveCount(1);
  await expect(page.getByRole("alert")).toHaveCount(0);
});

test("contact sending state hides submit icon, removes duplicate visible text, sets aria-busy, and keeps focus", async ({
  page,
}, info) => {
  test.skip(info.project.name !== "email-configured");
  const releaseResponse = Promise.withResolvers<void>();
  await page.route("https://formspree.io/f/**", async (route) => {
    await releaseResponse.promise;
    await route.fulfill({ status: 200, json: { ok: true } });
  });
  await page.goto("/#contact");
  await fillContact(page);
  const form = page.locator("#contact form");
  const submit = page.locator('#contact button[type="submit"]');
  await submit.focus();
  await page.keyboard.press("Enter");
  try {
    await expect(submit).toHaveText("Sending…");
    await expect(form).toHaveAttribute("aria-busy", "true");
    await expect(submit.locator("svg")).toHaveCount(0);
    await expect(submit).toHaveAttribute("aria-disabled", "true");
    await expect(submit).toBeFocused();

    for (const selector of ["#full-name", "#email", "#message"]) {
      const field = page.locator(selector);
      await expect(field).toHaveAttribute("readonly", "");
      await expect(field).toHaveCSS("opacity", "0.65");
      await expect(field).toHaveCSS("cursor", "wait");
    }

    const status = page.getByRole("status");
    await expect(status).toHaveCount(1);
    await expect(status).toHaveText("Sending your message…");
    const srWrapper = page
      .locator("#contact .sr-only")
      .filter({ has: status })
      .first();
    await expect(srWrapper).toHaveCSS("overflow", "hidden");
    await expect(srWrapper).toHaveCSS("clip", "rect(0px, 0px, 0px, 0px)");
    const srBox = await srWrapper.boundingBox();
    expect(srBox).not.toBeNull();
    expect(srBox!.width).toBeLessThanOrEqual(1);
    expect(srBox!.height).toBeLessThanOrEqual(1);
    await expect(
      page.locator("#contact form").getByText("Sending your message…"),
    ).toHaveCount(1);
  } finally {
    releaseResponse.resolve();
  }
  await expect(page.getByRole("status")).toContainText("Message sent");
});

test("contact success state renders framed confirmation callout distinct from idle", async ({
  page,
}, info) => {
  test.skip(info.project.name !== "email-configured");
  await page.route("https://formspree.io/f/**", (route) =>
    route.fulfill({ status: 200, json: { ok: true } }),
  );
  await page.goto("/#contact");
  await expect(page.locator("#contact .form-callout")).toHaveCount(0);
  await fillContact(page);
  await page.getByRole("button", { name: "Send message" }).click();

  const callout = page.locator(
    '#contact .form-callout.form-callout-success[data-status="success"]',
  );
  await expect(callout).toBeVisible();
  await expect(callout.locator('svg[aria-hidden="true"]')).toHaveCount(1);
  await expect(callout).toHaveCSS("border-top-color", "rgb(52, 211, 153)");
  await expect(callout).toHaveCSS("background-color", "rgb(16, 42, 34)");
  await expect(callout).toHaveCSS("color", "rgb(209, 250, 229)");
  await expect(callout.getByRole("status")).toHaveText(
    "Message sent. Thank you for reaching out.",
  );
  await expect(page.getByRole("status")).toHaveCount(1);
  await expect(page.getByRole("alert")).toHaveCount(0);
  await expect(page.getByLabel("Full name")).toHaveValue("");
});

test("contact error and timeout use first-person voice, framed callout, and timeout promotes email draft to primary", async ({
  page,
}, info) => {
  test.skip(info.project.name !== "email-configured");
  await page.clock.install();
  let stall = false;
  const releaseResponse = Promise.withResolvers<void>();
  await page.route("https://formspree.io/f/**", async (route) => {
    if (stall) {
      await releaseResponse.promise;
      await route.fulfill({ json: { ok: true } });
      return;
    }
    await route.fulfill({ status: 500, json: { error: "Unavailable" } });
  });
  await page.goto("/#contact");
  await fillContact(page);

  const submit = page.locator('#contact button[type="submit"]');
  await submit.click();

  const errorCallout = page.locator(
    '#contact .form-callout.form-callout-error[data-status="error"]',
  );
  await expect(errorCallout).toBeVisible();
  await expect(
    errorCallout.locator('.form-callout-header svg[aria-hidden="true"]'),
  ).toHaveCount(1);
  await expect(errorCallout).toHaveCSS(
    "border-top-color",
    "rgb(248, 113, 113)",
  );
  await expect(errorCallout).toHaveCSS("background-color", "rgb(41, 21, 24)");
  await expect(errorCallout.getByRole("alert")).toContainText(
    "Your message could not be sent.",
  );
  await expect(errorCallout.getByRole("alert")).toContainText(
    "Your text has been kept. You can use the email draft below.",
  );
  await expect(submit).toHaveText("Try again");
  await expect(submit).toHaveClass(/\bprimary\b/);
  const errorActions = errorCallout.locator(".email-draft-actions");
  await expect(
    errorActions.getByRole("button", { name: "Copy draft" }),
  ).toBeVisible();
  const errorOpenLink = errorActions.getByRole("link", {
    name: "Open email draft",
  });
  await expect(errorOpenLink).toBeVisible();
  await expect(errorOpenLink).not.toHaveClass(/\bprimary\b/);
  await expect(page.getByRole("alert")).toHaveCount(1);
  await expect(page.getByRole("status")).toHaveCount(1);

  stall = true;
  try {
    await submit.focus();
    await page.keyboard.press("Enter");
    await expect(page.locator("#contact form")).toHaveAttribute(
      "aria-busy",
      "true",
    );
    await page.clock.runFor(15_100);

    const warningCallout = page.locator(
      '#contact .form-callout.form-callout-warning[data-status="unconfirmed"]',
    );
    await expect(warningCallout).toBeVisible();
    await expect(
      warningCallout.locator('.form-callout-header svg[aria-hidden="true"]'),
    ).toHaveCount(1);
    await expect(warningCallout).toHaveCSS(
      "border-top-color",
      "rgb(234, 179, 8)",
    );
    await expect(warningCallout).toHaveCSS(
      "background-color",
      "rgb(41, 33, 18)",
    );
    await expect(warningCallout.getByRole("alert")).toContainText(
      "I couldn’t confirm delivery.",
    );
    await expect(warningCallout.getByRole("alert")).toContainText(
      "Your text has been kept. You can use the email draft below.",
    );
    await expect(submit).toHaveText("Try again");
    await expect(submit).toHaveClass(/\bbutton\b/);
    await expect(submit).not.toHaveClass(/\bprimary\b/);
    const timeoutActions = warningCallout.locator(".email-draft-actions");
    await expect(
      timeoutActions.getByRole("button", { name: "Copy draft" }),
    ).toBeVisible();
    const timeoutOpenLink = timeoutActions.getByRole("link", {
      name: "Open email draft",
    });
    await expect(timeoutOpenLink).toHaveClass(/\bbutton\b/);
    await expect(timeoutOpenLink).toHaveClass(/\bprimary\b/);
    await expect(page.getByRole("alert")).toHaveCount(1);
    await expect(page.getByRole("status")).toHaveCount(1);
  } finally {
    releaseResponse.resolve();
  }
});

test("long-draft timeout promotes Copy draft to primary and keeps Open email app secondary", async ({
  page,
}, info) => {
  test.skip(info.project.name !== "email-configured");
  await page.clock.install();
  const releaseResponse = Promise.withResolvers<void>();
  await page.route("https://formspree.io/f/**", async (route) => {
    await releaseResponse.promise;
    await route.fulfill({ json: { ok: true } });
  });
  await page.goto("/#contact");
  await fillContact(page);
  const longMessage = "é".repeat(2500);
  await page.getByLabel("Message", { exact: true }).fill(longMessage);

  const submit = page.locator('#contact button[type="submit"]');
  try {
    await submit.focus();
    await page.keyboard.press("Enter");
    await expect(page.locator("#contact form")).toHaveAttribute(
      "aria-busy",
      "true",
    );
    await page.clock.runFor(15_100);

    const warningCallout = page.locator(
      '#contact .form-callout.form-callout-warning[data-status="unconfirmed"]',
    );
    await expect(warningCallout).toBeVisible();
    await expect(warningCallout.getByRole("alert")).toContainText(
      "I couldn’t confirm delivery.",
    );
    await expect(warningCallout.getByRole("alert")).toContainText(
      "Copy the full draft below, then open your email app.",
    );
    await expect(submit).toHaveText("Try again");
    await expect(submit).toHaveClass(/\bbutton\b/);
    await expect(submit).not.toHaveClass(/\bprimary\b/);

    const actions = warningCallout.locator(".email-draft-actions");
    const copyDraftButton = actions.getByRole("button", { name: "Copy draft" });
    const openEmailLink = actions.getByRole("link", { name: "Open email app" });
    await expect(copyDraftButton).toHaveClass(/\bbutton\b/);
    await expect(copyDraftButton).toHaveClass(/\bprimary\b/);
    await expect(openEmailLink).toHaveClass(/\bbutton\b/);
    await expect(openEmailLink).not.toHaveClass(/\bprimary\b/);
    await expect(openEmailLink).toHaveAttribute(
      "href",
      /^mailto:rayyanahmed265@yahoo\.com\?subject=[^&]{1,100}$/,
    );
    await expect(warningCallout.getByLabel("Email draft text")).toHaveValue(
      `Name: Portfolio reviewer\nEmail: reviewer@example.com\n\n${longMessage}`,
    );
  } finally {
    releaseResponse.resolve();
  }
});

test("mailto draft encodes special characters (&, ?, %, quotes, newlines) while Copy draft preserves raw text", async ({
  page,
}, info) => {
  await page.context().grantPermissions(["clipboard-read", "clipboard-write"]);
  if (info.project.name === "email-configured") {
    await page.route("https://formspree.io/f/**", (route) =>
      route.fulfill({ status: 500, body: "Unavailable" }),
    );
  }
  await page.goto("/#contact");
  const fullName = `O'Brien & "Co"`;
  const email = "test+tag@example.com";
  const message = `Budget: 50% & rising? "Yes" — line 1\nLine 2 & Q=1?`;
  const expectedRaw = `Name: ${fullName}\nEmail: ${email}\n\n${message}`;

  await page.getByLabel("Full name").fill(fullName);
  await page.getByLabel("Email address").fill(email);
  await page.getByLabel("Message", { exact: true }).fill(message);
  await page
    .getByRole("button", { name: /Send message|Prepare email draft/ })
    .click();

  const draftLink = page.getByRole("link", { name: "Open email draft" });
  await expect(draftLink).toBeVisible();
  const href = await draftLink.getAttribute("href");
  expect(href).not.toBeNull();
  const query = href!.split("?")[1];
  expect(query.split("&")).toHaveLength(2);
  expect(query).toContain("%26");
  expect(query).toContain("%3F");
  expect(query).toContain("%25");
  expect(query).toContain("%22");
  expect(query).toContain("%0D%0A");
  expect(query).toContain("%20");
  expect(new URL(href!).searchParams.get("body")).toBe(
    expectedRaw.replaceAll("\n", "\r\n"),
  );

  await page.getByRole("button", { name: "Copy draft" }).click();
  await expect(page.getByRole("button", { name: "Copied" })).toBeVisible();
  await expect
    .poll(() =>
      page.evaluate(async () =>
        (await navigator.clipboard.readText()).replaceAll("\r\n", "\n"),
      ),
    )
    .toBe(expectedRaw);
});

test("editing fields during timeout recovery keeps the alert and updates the live draft", async ({
  page,
}, info) => {
  test.skip(info.project.name !== "email-configured");
  await page.context().grantPermissions(["clipboard-read", "clipboard-write"]);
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
    await expect(page.locator("#contact form")).toHaveAttribute(
      "aria-busy",
      "true",
    );
    await page.clock.runFor(15_100);

    const warningCallout = page.locator(
      '#contact .form-callout.form-callout-warning[data-status="unconfirmed"]',
    );
    const openLink = warningCallout.getByRole("link", {
      name: "Open email draft",
    });
    await expect(warningCallout.getByRole("alert")).toContainText(
      "I couldn’t confirm delivery.",
    );
    await expect(openLink).toHaveClass(/\bprimary\b/);

    await page.getByLabel("Email address").fill("reviewer@example.com ");
    await expect(warningCallout.getByRole("alert")).toContainText(
      "I couldn’t confirm delivery.",
    );
    await expect(openLink).toHaveClass(/\bprimary\b/);
    await expect(submit).toHaveText("Try again");
    await expect(submit).not.toHaveClass(/\bprimary\b/);

    const updatedMessage = "Updated follow-up message after timeout.";
    await page.getByLabel("Message", { exact: true }).fill(updatedMessage);
    await expect(warningCallout.getByRole("alert")).toContainText(
      "I couldn’t confirm delivery.",
    );
    await expect(openLink).toHaveClass(/\bprimary\b/);
    await expect(submit).toHaveText("Try again");
    await expect(submit).not.toHaveClass(/\bprimary\b/);

    const updatedHref = await openLink.getAttribute("href");
    expect(new URL(updatedHref!).searchParams.get("body")).toContain(
      updatedMessage,
    );
    await warningCallout.getByRole("button", { name: "Copy draft" }).click();
    await expect
      .poll(() =>
        page.evaluate(async () =>
          (await navigator.clipboard.readText()).replaceAll("\r\n", "\n"),
        ),
      )
      .toContain(updatedMessage);
    expect(attempts).toBe(1);
  } finally {
    releaseResponse.resolve();
  }
});

test("homepage selected work matches canonical workGroups, includes all eight projects, and shows stack pills on featured cards", async ({
  page,
}) => {
  await page.goto("/");
  const selected = page.locator("#portfolio");
  const groupHeadings = await selected
    .locator(".work-home-group h3.work-home-group-title")
    .allInnerTexts();
  expect(groupHeadings).toEqual([
    "AI products & automation",
    "Enterprise workflows & documents",
    "Models & ML infrastructure",
  ]);

  const expectedGroups: Record<string, string[]> = {
    products: ["solace-ai", "auto-apply-ai", "linkedin-mcp"],
    enterprise: ["prism", "medcodex", "veridoc"],
    models: ["usd-volatility-forecasting", "qwen-image-lora"],
  };
  for (const [groupId, slugs] of Object.entries(expectedGroups)) {
    const groupSlugs = await selected
      .locator(`.work-home-group[data-group="${groupId}"] .work-card`)
      .evaluateAll((cards) =>
        cards.map((card) => card.getAttribute("data-project")),
      );
    expect(groupSlugs).toEqual(slugs);
  }

  await expect(selected.locator(".work-card")).toHaveCount(8);
  await expect(selected.locator(".work-card h4")).toHaveCount(8);
  await expect(selected.locator(".work-card h3")).toHaveCount(0);
  const headingStyle = await selected
    .locator(".work-card h4")
    .first()
    .evaluate((el) => {
      const style = getComputedStyle(el);
      return {
        fontFamily: style.fontFamily,
        fontWeight: style.fontWeight,
        lineHeight: Number.parseFloat(style.lineHeight),
        fontSize: Number.parseFloat(style.fontSize),
      };
    });
  expect(headingStyle.fontFamily).toContain("Instrument Serif");
  expect(headingStyle.fontWeight).toBe("400");
  expect(headingStyle.lineHeight / headingStyle.fontSize).toBeCloseTo(1.08, 2);

  for (const slug of ["solace-ai", "auto-apply-ai", "prism", "medcodex"]) {
    const card = selected.locator(`.work-card[data-project="${slug}"]`);
    await expect(card.locator(".work-card-preview")).toBeVisible();
    const tags = card.getByRole("list", { name: "Technology" }).locator("li");
    await expect(tags).toHaveCount(3);
  }
});

test("mobile homepage hero keeps circular portrait unclipped, surfaces proof stats above fold, and stays within 6800px height budget", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await page.evaluate(() => document.fonts.ready);

  const portraitFrame = page.locator(".portrait-frame");
  await expect(portraitFrame).toBeVisible();
  await expect(portraitFrame).toHaveCSS("border-radius", "50%");
  const portraitBox = await portraitFrame.boundingBox();
  expect(portraitBox).not.toBeNull();
  expect(
    Math.abs(portraitBox!.width - portraitBox!.height),
  ).toBeLessThanOrEqual(1);
  const portraitCompletelyAboveFold =
    portraitBox!.y + portraitBox!.height <= 844;
  const portraitCompletelyBelowFold = portraitBox!.y >= 844;
  expect(portraitCompletelyAboveFold || portraitCompletelyBelowFold).toBe(true);

  const proofItems = page.locator(".hero-proof > *");
  await expect(proofItems).toHaveCount(3);
  for (let i = 0; i < 3; i++) {
    const box = await proofItems.nth(i).boundingBox();
    expect(box).not.toBeNull();
    expect(box!.y + box!.height).toBeLessThanOrEqual(844);
  }

  const scrollHeight = await page.evaluate(
    () => document.documentElement.scrollHeight,
  );
  expect(scrollHeight).toBeLessThanOrEqual(6800);
});

test("desktop homepage deduplicates Islamabad, removes status dot, uses semantic arrows, avoids fold clip, and cross-links proof, recognition, and Nobility RCM", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto("/");
  await page.evaluate(() => document.fonts.ready);

  await expect(page.locator(".status-dot")).toHaveCount(0);
  await expect(page.locator(".hero-focus")).toHaveText(
    "LangGraph, RAG, and evaluation",
  );
  await expect(page.locator(".location")).toContainText("Islamabad, Pakistan");
  await expect(page.locator(".location")).toContainText(
    "AI Engineer at Nobility RCM",
  );
  const homeText = await page.locator("#home").innerText();
  expect(homeText.match(/Islamabad/g)).toHaveLength(1);

  // Semantic icons: anchor-down on Explore my work, internal arrow on Let's talk & Browse all eight projects, download on Download full Resume
  await expect(
    page
      .getByRole("link", { name: "Explore my work" })
      .locator('svg line[x1="12"][y1="5"][x2="12"][y2="19"]'),
  ).toHaveCount(1);
  for (const label of ["Let’s talk", "Browse all eight projects"]) {
    const link = page.getByRole("link", { name: label });
    await expect(
      link.locator('svg line[x1="5"][y1="12"][x2="19"][y2="12"]'),
    ).toHaveCount(1);
    await expect(
      link.locator('svg line[x1="7"][y1="17"][x2="17"][y2="7"]'),
    ).toHaveCount(0);
  }
  const resumeLink = page.getByRole("link", { name: "Download full Resume" });
  await expect(
    resumeLink.locator(
      'svg path[d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"]',
    ),
  ).toHaveCount(1);

  // "Browse all eight projects" must not be sliced across y = 1000
  const browseBox = await page
    .getByRole("link", { name: "Browse all eight projects" })
    .boundingBox();
  expect(browseBox).not.toBeNull();
  expect(browseBox!.y + browseBox!.height <= 1000 || browseBox!.y >= 1000).toBe(
    true,
  );

  // Hero proof cross-links
  const medCodexProof = page.locator('.hero-proof a[href="/work/medcodex/"]');
  await expect(medCodexProof).toContainText("~40%");
  await expect(medCodexProof).toContainText(
    "Medical-coding workflow efficiency gain at Nobility RCM (private baseline)",
  );
  const loraProof = page.locator(
    '.hero-proof a[href="/work/qwen-image-lora/"]',
  );
  await expect(loraProof).toContainText("Third prize");
  await expect(loraProof).toContainText("Qwen-Image LoRA Training Competition");

  // Nobility RCM cross-links to Prism and MedCodex
  const currentRole = page.locator(".role[data-current]");
  await expect(
    currentRole.getByRole("link", { name: "Prism" }),
  ).toHaveAttribute("href", "/work/prism/");
  await expect(
    currentRole.getByRole("link", { name: "MedCodex" }),
  ).toHaveAttribute("href", "/work/medcodex/");

  // Recognition card links to /work/qwen-image-lora/
  const recognitionCard = page.locator(".recognition article").first();
  await expect(
    recognitionCard.locator('a[href="/work/qwen-image-lora/"]'),
  ).toContainText("Qwen-Image LoRA Training Competition");
  await expect(recognitionCard).toContainText(
    "1.7 GB LoRA · 12,000+ images · 40 categories · single-GPU training.",
  );
});

test("homepage aligns Resume spelling, H2 punctuation, domain terms, Skills dek placement, and preserves 4-quadrant skills", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto("/");

  // Unaccented Resume everywhere on homepage
  const bodyText = await page.locator("body").innerText();
  expect(bodyText).not.toMatch(/résumé/i);
  await expect(
    page.getByRole("link", { name: "Download full Resume", exact: true }),
  ).toBeVisible();

  // No trailing periods on section H2s
  const sectionH2s = await page
    .locator(
      "main section > h2, main section .section-heading h2, main section > div > h2",
    )
    .allInnerTexts();
  expect(sectionH2s.map((s) => s.replace(/\s+/g, " ").trim())).toEqual([
    "Selected work",
    "How I work",
    "Experience, in practice",
    "From orchestration to operations",
    "Have a problem worth solving?",
  ]);

  // Consistent domain vocabulary in hero description
  await expect(page.locator(".hero-description")).toContainText(
    "medical coding, financial analytics, document intelligence, and browser automation.",
  );

  // Grounded How I work copy removes repeated domain-list bio paragraph
  await expect(page.locator("#about .about-copy p")).toHaveCount(1);
  await expect(page.locator("#about")).toContainText(
    "retrieval and data flows",
  );
  await expect(page.locator("#about")).toContainText("human review");

  // Skills dek directly beneath heading on desktop
  await page.evaluate(() => document.fonts.ready);
  const skillsDek = page.locator("#skills .section-heading p");
  await expect(skillsDek).toHaveText(
    "The tools behind the work, organized by what they enable.",
  );
  const { skillsTitleBox, skillsDekBox } = await page.evaluate(() => {
    const title = document
      .querySelector("#skills-title")
      ?.getBoundingClientRect();
    const dek = document
      .querySelector("#skills .section-heading p")
      ?.getBoundingClientRect();
    return {
      skillsTitleBox: title
        ? { x: title.x, y: title.y, height: title.height }
        : null,
      skillsDekBox: dek ? { x: dek.x, y: dek.y, height: dek.height } : null,
    };
  });
  expect(skillsTitleBox).not.toBeNull();
  expect(skillsDekBox).not.toBeNull();
  expect(skillsDekBox!.y).toBeGreaterThanOrEqual(
    skillsTitleBox!.y + skillsTitleBox!.height - 2,
  );
  expect(Math.abs(skillsDekBox!.x - skillsTitleBox!.x)).toBeLessThanOrEqual(4);

  // Preserve 4-quadrant skills including Harness Engineering and Deep Agents
  await expect(page.locator(".skills-grid article")).toHaveCount(4);
  await expect(page.locator(".skills-grid")).toContainText(
    "Harness Engineering",
  );
  await expect(page.locator(".skills-grid")).toContainText("Deep Agents");
});
