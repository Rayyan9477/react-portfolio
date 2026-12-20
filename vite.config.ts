import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { defineConfig, type Connect, type HtmlTagDescriptor } from "vite";
import react from "@vitejs/plugin-react";
import { profile } from "./src/data/profile.ts";
import { workPath, workProjects } from "./src/data/work.ts";
import WorkPage from "./src/work/WorkPage.tsx";

const pages = new Map(
  workProjects.map((project) => [workPath(project.slug), project] as const),
);
const workEntries = ["/work/", ...pages.keys()];

const redirectWorkAliases: Connect.NextHandleFunction = (
  request,
  response,
  next,
) => {
  const url = new URL(request.url ?? "/", "http://localhost");
  const path = url.pathname.toLowerCase().replace(/\/index\.html$/, "/");
  const canonical = path.endsWith("/") ? path : `${path}/`;
  if (url.pathname === canonical || !workEntries.includes(canonical)) {
    next();
    return;
  }
  response.writeHead(308, { Location: canonical + url.search });
  response.end();
};

export default defineConfig({
  appType: "mpa",
  plugins: [
    react(),
    {
      name: "portfolio-work-pages",
      configureServer(server) {
        server.middlewares.use(redirectWorkAliases);
      },
      configurePreviewServer(server) {
        server.middlewares.use(redirectWorkAliases);
      },
      transformIndexHtml(html, context) {
        const path = context.path.replace(/index\.html$/, "");
        if (!workEntries.includes(path)) return;

        const project = pages.get(path);
        const title = `${project?.name ?? "Work"} | ${profile.name}`;
        const description =
          project?.description ??
          "Explore eight engineering case studies across AI products, enterprise workflows, and machine learning.";
        const url = new URL(path, profile.site).href;
        const socialImage = new URL("social-preview.png", profile.site).href;
        const tags: HtmlTagDescriptor[] = [
          { tag: "title", children: title, injectTo: "head" },
          {
            tag: "meta",
            attrs: { name: "description", content: description },
            injectTo: "head",
          },
          {
            tag: "link",
            attrs: { rel: "canonical", href: url },
            injectTo: "head",
          },
          ...Object.entries({
            "og:type": project ? "article" : "website",
            "og:title": title,
            "og:description": description,
            "og:url": url,
            "og:image": socialImage,
            "og:image:width": "1200",
            "og:image:height": "630",
            "og:image:alt": "Rayyan Ahmed, Generative AI Engineer",
          }).map(([property, content]): HtmlTagDescriptor => ({
            tag: "meta",
            attrs: { property, content },
            injectTo: "head",
          })),
          ...Object.entries({
            "twitter:card": "summary_large_image",
            "twitter:title": title,
            "twitter:description": description,
            "twitter:image": socialImage,
            "twitter:image:alt": "Rayyan Ahmed, Generative AI Engineer",
          }).map(([name, content]): HtmlTagDescriptor => ({
            tag: "meta",
            attrs: { name, content },
            injectTo: "head",
          })),
        ];
        const content = renderToStaticMarkup(
          createElement(WorkPage, { project }),
        );
        return {
          html: html.replace("<!-- WORK_CONTENT -->", () => content),
          tags,
        };
      },
    },
  ],
  build: {
    rolldownOptions: {
      input: [
        "index.html",
        ...workEntries.map((path) => `${path.slice(1)}index.html`),
      ],
    },
  },
});
