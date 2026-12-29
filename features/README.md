# 特集（/features/）

サイトの「特集」タブに出すページの原稿。特集は不定期で、お題は毎回変わる（年の振り返り、若者の流行り、など）。
1つの特集が1つのフォルダー。`site/scripts/prepare-content.mjs` がビルドの前に読み、`site/generated/features.json` と
`site/public/features/<特集>/images/` を作る。

```
features/<特集の slug>/
  feature.json   題名・公開時刻・ページの一覧
  hub.html       特集のトップ（/features/<特集>/）の本文
  pages/<ページの slug>.html   各ページ（/features/<特集>/<ページ>/）の本文
  images/        イラスト（cover は 800×1200、各ページの hero は 1200×630、og は 1200×630）
```

## feature.json

| 項目 | 内容 |
|---|---|
| `slug` | フォルダー名と同じ |
| `title` / `sub` / `lead` / `note` | 題名、副題、リード、一覧に出す一言 |
| `titleParts` / `coverTitle` | 題名の折り返し位置（一覧の見出しと、表紙に重ねる文字） |
| `kicker` | 一覧に出す短い説明（「全6カ国」など） |
| `pagesLabel` / `pageUnit` | ページの呼び方（「国別の記事」「国」）。無ければ「この特集の記事」「記事」 |
| `publishAt` | 公開時刻（ISO 8601、+09:00）。**この時刻より前は、タブにも一覧にもページにも出ない**（404） |
| `cover` / `og` | `images/` の中のファイル名。表紙と、共有したときの画像 |
| `pages[]` | `slug`、`label`（国名など）、`title`、`summary`、`hero`、`heroAlt`、`related`（下に並べる本紙記事の slug） |

## 本文（hub.html と pages/*.html）

- 記事と同じく、数字と事実には出典のリンクを付ける。本紙の記事へは `/<slug>/`、外部へは `https://…`。
- 使える HTML は `site/lib/sanitize.ts` の `cleanFeatureHtml` が通すものだけ。`style` は幅（`width:60%`）と高さ（`height:86px`）だけ通る。
  見た目は `site/app/globals.css` の「特集」の節の class（`ft-…`）で付ける。
- イラストは Canva で作る（`docs/canva.md` の「確かめること」を守る）。サイトでは絵の下に「イラスト：AIで作成」と出す。

## 公開の流れ

1. フォルダーを足して `main` に push する。`publishAt` より前なら、サイトには何も出ない。
2. `publishAt` を過ぎると、「特集」タブと一覧、各ページが出る（作り置きのページは最大5分で替わる）。
3. 取り下げるときは、フォルダーを消すか `publishAt` を先の時刻にして push する。

特集が1つも無い（または全部が公開前の）あいだ、「特集」タブは出ない。
