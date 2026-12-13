// @ts-check
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import remarkMath from "remark-math";
import rehypeKatex from "rehype-katex";
import figuras from "./src/plugins/figuras.mjs";

export default defineConfig({
  // GitHub Pages: the workflow passes the address (https://<user>.github.io or the custom domain) and the base
  // path (/<repo> for a project site, empty with a custom domain or a <user>.github.io repo)
  site: process.env.SITE_URL || "http://localhost:4321",
  base: process.env.BASE_PATH || "/",
  trailingSlash: "ignore",
  integrations: [sitemap()],
  devToolbar: { enabled: false },
  markdown: {
    remarkPlugins: [remarkMath],
    rehypePlugins: [rehypeKatex, figuras],
    shikiConfig: { theme: "github-light" },
  },
});
