/**
 * dot: 一覧の丸 / bg, fg: 名前つきバッジ / width: 丸が開いたときの幅(px)
 * icon: トップページのタイルの絵柄
 */
export const CATEGORIES = {
  競技プログラミング: { dot: "#2a4b9b", bg: "#e3e9f6", fg: "#2a4b9b", width: 130, icon: "#2a4b9b" },
  IT: { dot: "#c4ec00", bg: "#edf5bd", fg: "#4a5900", width: 31, icon: "#9dbd00" },
  資産運用: { dot: "#f2a81d", bg: "#fbebc8", fg: "#754a00", width: 69, icon: "#f2a81d" },
  ビジネス: { dot: "#d9583f", bg: "#f8e0db", fg: "#8f301d", width: 69, icon: "#c94a32" },
  その他: { dot: "#a5a59f", bg: "#ebebe8", fg: "#55554f", width: 57, icon: "#a5a59f" },
} as const;

export type Category = keyof typeof CATEGORIES;
export const CATEGORY_NAMES = Object.keys(CATEGORIES) as [Category, ...Category[]];
