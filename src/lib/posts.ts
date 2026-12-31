import { type CollectionEntry, getCollection } from "astro:content";

export type Post = CollectionEntry<"blog">;

export const postUrl = (post: Post) => `/${post.id}/`;

/** 画面に出すタイトル。先頭の【Python】は省く(<title>には残す)。 */
export const displayTitle = (post: Post) => post.data.title.replace(/^【Python】/, "");

/** YYYY.MM.DD */
export const formatDate = (date: Date) => date.toISOString().slice(0, 10).replaceAll("-", ".");

/** 新しい順の全記事 */
export const getPosts = async (): Promise<Post[]> =>
  (await getCollection("blog")).sort(
    (a, b) => b.data.date.getTime() - a.data.date.getTime() || a.id.localeCompare(b.id),
  );

/**
 * 「次に読む」に出す記事。キーワードの一致を100点、同じタグ1つを50点とし、
 * 同点なら日付が近い順。関連する記事がなければ最新の記事を返す。
 */
export const getRelatedPosts = (posts: Post[], post: Post, count = 3): Post[] => {
  const others = posts.filter((other) => other.id !== post.id);
  const distance = (other: Post) => Math.abs(other.data.date.getTime() - post.data.date.getTime());
  const related = others
    .map((other) => ({
      other,
      score:
        (other.data.keywords === post.data.keywords ? 100 : 0) +
        50 * other.data.tags.filter((tag) => post.data.tags.includes(tag)).length,
    }))
    .filter(({ score }) => score > 0)
    .sort((a, b) => b.score - a.score || distance(a.other) - distance(b.other))
    .map(({ other }) => other);
  return (related.length > 0 ? related : others).slice(0, count);
};
