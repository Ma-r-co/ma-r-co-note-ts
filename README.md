# Ma-r-co note [![Netlify Status](https://api.netlify.com/api/v1/badges/49432dcb-c0b2-4704-bc6f-9348416a2eed/deploy-status)](https://app.netlify.com/sites/marco-note/deploys)

[https://marco-note.net](https://marco-note.net) のソースです。[Astro](https://astro.build/) で作っています。

## コマンド

| コマンド | 内容 |
| --- | --- |
| `npm install` | 依存パッケージを入れる |
| `npm run dev` | 書きながら確認する(http://localhost:4321) |
| `npm run build` | `dist/` に公開用のファイルを作る |
| `npm run preview` | 作ったファイルを確認する |
| `npm run check` | 型を確認する |

## 記事の書き方

`blog/` の下にフォルダを作り、`index.md` を置きます。画像は同じフォルダに入れて `![説明](画像.png)` と書きます。

```md
---
title: 記事のタイトル
date: 2026-01-01
description: 検索結果に出る説明文
slug: url-of-the-post
category: IT
image: ./eyecatch.png
tags:
  - Astro
keywords: Astro
---
```

- `slug` がそのままURLになります(`/url-of-the-post/`)。小文字で書きます。
- `category` は 競技プログラミング / IT / 資産運用 / ビジネス / その他 のどれかです。
- `image` はアイキャッチ画像です。記事と同じフォルダに置きます。横1200×縦700pxくらいが目安です。スマホでは正方形に近い形に切り抜くので、見せたいものは中央の上寄りに置きます。省くと、カテゴリの色と絵柄が代わりに出ます。
- 数式は `$...$`、広告を入れる場所には `<adsense></adsense>` と書きます。

## 公開

Netlifyが `netlify.toml` の設定でビルドします。広告とアクセス解析は、本番のビルド(`CONTEXT=production`)でだけ読み込みます。それ以外では広告の場所に灰色の枠が出ます。
