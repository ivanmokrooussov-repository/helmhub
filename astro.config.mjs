import { writeFileSync } from "node:fs";
import sitemap from "@astrojs/sitemap";
import { defineConfig } from "astro/config";

// Public site URL. Keep this in sync with siteUrl in src/config.ts.
const site = "https://helmhub.pages.dev";

export default defineConfig({
  site,
  output: "static",
  outDir: "./dist",
  trailingSlash: "always",
  build: {
    format: "directory",
  },
  integrations: [
    sitemap(),
    {
      name: "helmhub-sitemap-xml",
      hooks: {
        "astro:build:done": ({ dir, pages }) => {
          const locs = [];
          for (const page of pages) {
            const pathname = page.pathname ?? "";
            if (pathname.includes("404")) continue;
            let path = pathname.startsWith("/") ? pathname : `/${pathname}`;
            if (path.endsWith("/index.html")) path = path.slice(0, -"index.html".length);
            if (path.endsWith(".html")) continue;
            if (!path.endsWith("/")) path = `${path}/`;
            const loc = new URL(path, `${site}/`).href;
            if (!locs.includes(loc)) locs.push(loc);
          }
          locs.sort((a, b) => a.localeCompare(b));
          const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${locs
            .map((loc) => `  <url><loc>${loc}</loc></url>`)
            .join("\n")}\n</urlset>\n`;
          writeFileSync(new URL("sitemap.xml", dir), xml);
        },
      },
    },
  ],
});
