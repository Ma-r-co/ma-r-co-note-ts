/**
 * icon: 絵柄 / bg, fg: 名前つきバッジ
 */
export const CATEGORIES = {
  競技プログラミング: { bg: "#e3e9f6", fg: "#2a4b9b", icon: "#2a4b9b" },
  IT: { bg: "#edf5bd", fg: "#4a5900", icon: "#9dbd00" },
  資産運用: { bg: "#fbebc8", fg: "#754a00", icon: "#f2a81d" },
  ビジネス: { bg: "#f8e0db", fg: "#8f301d", icon: "#c94a32" },
  その他: { bg: "#ebebe8", fg: "#55554f", icon: "#a5a59f" },
} as const;

export type Category = keyof typeof CATEGORIES;
export const CATEGORY_NAMES = Object.keys(CATEGORIES) as [Category, ...Category[]];
