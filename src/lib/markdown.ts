import GithubSlugger from "github-slugger";
import type { Element, Root as HastRoot } from "hast";
import katex from "katex";
import type { Nodes, Root as MdastRoot } from "mdast";
import type {} from "mdast-util-math";
import { toString } from "mdast-util-to-string";
import { SKIP, visit } from "unist-util-visit";
import type { VFile } from "vfile";
import { SITE } from "./site";

export interface TocItem {
  depth: number;
  slug: string;
  html: string;
}

const escapeHtml = (text: string) => text.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");

/** 見出しの中身を、数式だけ残したHTMLにする(目次用) */
const headingHtml = (node: Nodes): string => {
  if (node.type === "inlineMath") return katex.renderToString(node.value, { strict: "ignore" });
  if ("children" in node) return node.children.map(headingHtml).join("");
  return escapeHtml(toString(node));
};

/**
 * 見出しのidをGatsby版と同じ規則で付け、既存の#リンクを保つ。
 * 目次に使う見出しの一覧も、remarkPluginFrontmatter.toc として渡す。
 */
export const remarkHeadingIds = () => (tree: MdastRoot, file: VFile) => {
  const slugger = new GithubSlugger();
  const toc: TocItem[] = [];
  visit(tree, "heading", (node) => {
    const slug = slugger.slug(toString(node));
    node.data = { ...node.data, hProperties: { id: slug } };
    toc.push({ depth: node.depth, slug, html: headingHtml(node) });
  });
  if (file.data.astro?.frontmatter) file.data.astro.frontmatter.toc = toc;
};

/** 外部リンクは別タブで開く。 */
export const remarkExternalLinks = () => (tree: MdastRoot) => {
  visit(tree, "link", (node) => {
    if (!/^https?:\/\//.test(node.url) || node.url.startsWith(SITE.url)) return;
    node.data = { ...node.data, hProperties: { target: "_blank", rel: "noopener" } };
  });
};

/** 広告枠。記事中と、記事の終わりで使う。 */
export const AD_HTML =
  `<div class="ad"><ins class="adsbygoogle" data-ad-client="${SITE.adsense.client}" data-ad-slot="${SITE.adsense.slot}" ` +
  `data-ad-format="auto" data-full-width-responsive="true"></ins></div>`;

/** 記事中の <adsense></adsense> を広告枠に置き換える。Markdownとしては段落の中の2つのタグになる。 */
export const remarkAds = () => (tree: MdastRoot) => {
  visit(tree, "paragraph", (node, index, parent) => {
    if (!parent || index === undefined) return;
    const source = node.children.map((child) => ("value" in child ? child.value : "?")).join("");
    if (!/^<adsense>\s*<\/adsense>$/i.test(source.trim())) return;
    parent.children[index] = { type: "html", value: AD_HTML };
  });
};

/** 横に長い表は、表だけを横スクロールさせる。 */
export const rehypeTableScroll = () => (tree: HastRoot) => {
  visit(tree, "element", (node, index, parent) => {
    if (node.tagName !== "table" || !parent || index === undefined) return;
    const wrapper: Element = {
      type: "element",
      tagName: "div",
      properties: { className: ["table"], tabIndex: 0 },
      children: [node],
    };
    parent.children[index] = wrapper;
    return SKIP;
  });
};
