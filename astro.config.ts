import { unified } from "@astrojs/markdown-remark";
import sitemap from "@astrojs/sitemap";
import { defineConfig } from "astro/config";
import rehypeKatex from "rehype-katex";
import remarkGemoji from "remark-gemoji";
import remarkMath from "remark-math";
import { NOINDEX_PATHS, SITE } from "./src/lib/site";
import { rehypeTableScroll, remarkAds, remarkExternalLinks, remarkHeadingIds } from "./src/lib/markdown";

export default defineConfig({
  site: SITE.url,
  trailingSlash: "always",
  // 静的ファイルの置き場所は従来どおり static/
  publicDir: "./static",
  compressHTML: true,
  integrations: [
    sitemap({
      filter: (page) => !NOINDEX_PATHS.some((path) => new URL(page).pathname.startsWith(path)),
    }),
  ],
  markdown: {
    syntaxHighlight: "prism",
    processor: unified({
      remarkPlugins: [remarkMath, remarkGemoji, remarkHeadingIds, remarkExternalLinks, remarkAds],
      rehypePlugins: [[rehypeKatex, { strict: "ignore" }], rehypeTableScroll],
    }),
  },
});
