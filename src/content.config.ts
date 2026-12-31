import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";
import { CATEGORY_NAMES } from "./lib/categories";

const blog = defineCollection({
  loader: glob({
    base: "./blog",
    pattern: "**/index.md",
    // URLはフォルダ名ではなくfrontmatterのslugで決まる
    generateId: ({ data, entry }) => {
      if (typeof data.slug !== "string") throw new Error(`slugがありません: ${entry}`);
      return data.slug;
    },
  }),
  schema: ({ image }) => z.object({
    title: z.string(),
    date: z.coerce.date(),
    description: z.string(),
    category: z.enum(CATEGORY_NAMES),
    tags: z.array(z.string()).default([]),
    /** アイキャッチ画像。記事と同じフォルダの画像を ./画像.png の形で書く */
    image: image().optional(),
    keywords: z.string().default(""),
  }),
});

export const collections = { blog };
