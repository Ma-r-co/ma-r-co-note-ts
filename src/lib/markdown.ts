import GithubSlugger from "github-slugger";
import type { Element, Root as HastRoot } from "hast";
import type { Root as MdastRoot } from "mdast";
import { toString } from "mdast-util-to-string";
import { SKIP, visit } from "unist-util-visit";
import { SITE } from "./site";

/** 見出しのidをGatsby版と同じ規則で付け、既存の#リンクを保つ。 */
export const remarkHeadingIds = () => (tree: MdastRoot) => {
  const slugger = new GithubSlugger();
  visit(tree, "heading", (node) => {
    node.data = { ...node.data, hProperties: { id: slugger.slug(toString(node)) } };
  });
};

/** 外部リンクは別タブで開く。 */
export const remarkExternalLinks = () => (tree: MdastRoot) => {
  visit(tree, "link", (node) => {
    if (!/^https?:\/\//.test(node.url) || node.url.startsWith(SITE.url)) return;
    node.data = { ...node.data, hProperties: { target: "_blank", rel: "noopener" } };
  });
};

/** 記事中の <adsense></adsense> を広告枠に置き換える。Markdownとしては段落の中の2つのタグになる。 */
export const remarkAds = () => (tree: MdastRoot) => {
  const { client, slot } = SITE.adsense;
  visit(tree, "paragraph", (node, index, parent) => {
    if (!parent || index === undefined) return;
    const source = node.children.map((child) => ("value" in child ? child.value : "?")).join("");
    if (!/^<adsense>\s*<\/adsense>$/i.test(source.trim())) return;
    parent.children[index] = {
      type: "html",
      value:
        `<div class="ad"><ins class="adsbygoogle" data-ad-client="${client}" data-ad-slot="${slot}" ` +
        `data-ad-format="auto" data-full-width-responsive="true"></ins></div>`,
    };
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
