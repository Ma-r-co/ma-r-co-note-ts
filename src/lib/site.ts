export const SITE = {
  title: "Ma-r-co note",
  description: "Ma-r-co noteの記事一覧です。",
  url: "https://marco-note.net",
  twitter: "@marco_marticus",
  googleSiteVerification: "VlqJHuoT2MVEQTHfsITxNCg6bOLvmXMQnCxegBEQ3rk",
  analyticsId: "G-336YP0XSBD",
  recaptchaSiteKey: "6Ld9r1QuAAAAAE2XTW0ONm1het8CuCkXiRvfu4w2",
  adsense: { client: "ca-pub-7416328580394075", slot: "4572443902" },
} as const;

/** 検索エンジンに登録しないページ。サイトマップにも載せない。 */
export const NOINDEX_PATHS = ["/tags/", "/search/", "/contact/", "/thanks/", "/disclaimer/", "/privacy-policy/", "/404"];

/** 広告とアクセス解析は本番(Netlifyのproductionビルド)でだけ読み込む。 */
export const isProduction = process.env.CONTEXT === "production";
