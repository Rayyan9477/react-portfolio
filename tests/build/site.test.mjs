import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import { preview } from "vite";

const site = "https://rayyan-portfolio-mu.vercel.app";
const resume = "/Rayyan_Ahmed_AI_Engineer_Resume.pdf";
const socialImage = "/social-preview.png";
const workRoutes = [
  "/work/",
  "/work/auto-apply-ai/",
  "/work/linkedin-mcp/",
  "/work/medcodex/",
  "/work/prism/",
  "/work/qwen-image-lora/",
  "/work/solace-ai/",
  "/work/usd-volatility-forecasting/",
  "/work/veridoc/",
];

test("the production bundle serves the portfolio and its assets", async (t) => {
  const server = await preview({
    preview: { host: "127.0.0.1", port: 0, strictPort: true },
  });
  t.after(
    () =>
      new Promise((resolve, reject) => {
        server.httpServer.close((error) => (error ? reject(error) : resolve()));
      }),
  );
  const origin = `http://127.0.0.1:${server.httpServer.address().port}`;
  const get = (path) =>
    fetch(origin + path, {
      redirect: "manual",
      signal: AbortSignal.timeout(5_000),
    });
  const assets = new Set();

  for (const path of ["/", ...workRoutes]) {
    const response = await get(path);
    assert.equal(response.status, 200, path);
    assert.match(
      response.headers.get("content-type") ?? "",
      /text\/html/,
      path,
    );
    const html = await response.text();
    assert.ok(html.includes(`rel="canonical" href="${site}${path}"`), path);
    assert.ok(
      html.includes('name="twitter:card" content="summary_large_image"'),
      path,
    );
    assert.ok(html.includes('property="og:image:width" content="1200"'), path);
    assert.ok(html.includes('property="og:image:height" content="630"'), path);
    assert.match(html, /property="og:image:alt"\s+content="[^"]+"/, path);
    const imageUrl = html.match(/property="og:image"\s+content="([^"]+)"/)?.[1];
    assert.equal(imageUrl, site + socialImage, path);

    const pageAssets = [
      ...html.matchAll(/(?:href|src)="(\/assets\/[^"]+)"/g),
    ].map(([, asset]) => asset);
    assert.ok(
      pageAssets.some((asset) => asset.endsWith(".css")),
      path,
    );
    pageAssets.forEach((asset) => assets.add(asset));
    if (path === "/") {
      assert.ok(
        pageAssets.some((asset) => asset.endsWith(".js")),
        path,
      );
      assert.ok(
        /<noscript\b[^>]*>[\s\S]*?href="\/work\/"[\s\S]*?<\/noscript\s*>/.test(
          html,
        ),
        "The homepage links to the work index without JavaScript",
      );
    } else {
      assert.match(html, /<h1>[^<]+<\/h1>/, path);
      assert.doesNotMatch(html, /<script\b/, path);
    }
    if (path === "/work/") {
      for (const caseRoute of workRoutes.slice(1)) {
        assert.ok(html.includes(`href="${caseRoute}"`), caseRoute);
      }
    }
  }

  for (const asset of assets) {
    const response = await get(asset);
    assert.equal(response.status, 200, asset);
    const type = response.headers.get("content-type") ?? "";
    if (asset.endsWith(".css")) assert.match(type, /text\/css/, asset);
    if (asset.endsWith(".js")) assert.match(type, /javascript/, asset);
    assert.ok((await response.arrayBuffer()).byteLength > 0, asset);
  }

  for (const path of ["/work", "/work/prism"]) {
    const response = await get(`${path}?from=smoke-test`);
    assert.equal(response.status, 308, path);
    assert.equal(
      response.headers.get("location"),
      `${path}/?from=smoke-test`,
      path,
    );
    await response.body?.cancel();
  }
  const missing = await get("/work/nonexistent/");
  assert.equal(missing.status, 404);
  await missing.body?.cancel();

  const image = await get(socialImage);
  assert.equal(image.status, 200);
  assert.match(image.headers.get("content-type") ?? "", /image\/png/);
  const png = Buffer.from(await image.arrayBuffer());
  assert.equal(png.subarray(0, 8).toString("hex"), "89504e470d0a1a0a");
  assert.equal(png.readUInt32BE(16), 1200);
  assert.equal(png.readUInt32BE(20), 630);

  const sitemap = await get("/sitemap.xml");
  assert.equal(sitemap.status, 200);
  const urls = [...(await sitemap.text()).matchAll(/<loc>(.*?)<\/loc>/g)];
  assert.deepEqual(
    urls.map(([, url]) => url).sort(),
    ["/", ...workRoutes].map((path) => site + path).sort(),
  );

  const config = JSON.parse(
    await readFile(new URL("../../vercel.json", import.meta.url), "utf8"),
  );
  assert.ok(
    config.redirects.some(
      ({ source, destination, permanent }) =>
        source === "/resume.pdf" &&
        destination === resume &&
        permanent === true,
    ),
  );
  const pdf = await get(resume);
  assert.equal(pdf.status, 200);
  assert.match(pdf.headers.get("content-type") ?? "", /application\/pdf/);
  assert.equal(
    Buffer.from(await pdf.arrayBuffer())
      .subarray(0, 4)
      .toString(),
    "%PDF",
  );
});
