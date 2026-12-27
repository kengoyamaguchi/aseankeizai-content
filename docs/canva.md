# Canva の絵をアイキャッチにする

2026-12-27 に山口さんが承認した画風（A：質感のある平面画）。**1回の実行で1本**、その回でいちばん強い記事（`publishAt` が最初の記事）に付ける。1日の上限は10本（`scripts/make_canva_hero.py` が数える）。残りの記事は、いままでどおり `make_illust.js` のイラストで出す。

Canva のコネクター（ツール名に `generate-image`、`export-design` などが付くもの）が使えない、利用枠が足りない、うまく描けないときは、**いまのイラストのまま出す。記事は止めない。** 実行ログに理由を書く。利用枠の追加購入はしない。

## 手順

1. 先に `make_images.py` と `make_illust.js` を済ませる（失敗したときの控えになる）。
2. `python3 scripts/make_canva_hero.py --status` で残りの枠を見る。0本なら終わり。
3. `generate-image` を `aspectRatio: LANDSCAPE_16_9` で呼ぶ。`prompt` は下の型に、記事の場面を英語で入れる。
4. 返った `jobId` を `get-generate-image-job` で確かめる（1分前後かかる。30秒おきに、3分まで）。`SUCCESS` の `results[0].id`（`MA…`）が絵の ID。
5. 台紙 `DAHe5MHhi5s`（1200×630、1ページ）に絵をはめる。
   - `read-design`（`design_id: DAHe5MHhi5s`、`open_transaction: true`）で `transaction_id` と、ページいっぱいの要素の `locator_id`（いまは `PBjNfdgflTWq1h44-LBR4kstsQf82rxkJ`）を得る。
   - `edit-design-v2` の `code`：`const ops = []; ops.push(update_fill({ locator_id: "<locator_id>", asset_type: "image", asset_id: "<絵の ID>", alt_text: "illustration" })); return ops;`
   - 返った見本の絵を見て、下の「確かめること」に照らす。だめなら `finalize: "cancel"`。よければ `finalize: "commit"`。
6. `export-design`（`{"type":"jpg","quality":88,"width":1200,"height":630,"pages":[1]}`）で書き出し、返った URL をそのまま渡す。
   `python3 scripts/make_canva_hero.py articles/YYYY-MM-DD/<slug>.json "<URL>"`
   左上のラベルを重ねて `images/canva/<slug>.jpg` に保存し、`heroImage` を差し替える。
7. できた JPG を Read で開いて、もう一度確かめる。取りやめるときは `images/canva/<slug>.jpg` を消し、`node scripts/make_illust.js <その記事>` で元のイラストに戻す。

## prompt の型

最初の文と最後の2文は変えない（画風をそろえるため）。`<…>` だけ書き換える。

```
Editorial illustration for a Japanese business newspaper about <記事の主題を一言>. <場面を1〜2文：主役1つ、わき役2〜3つ、背景にその国らしい景色>. Keep the upper left corner calm and simple. Refined modern flat illustration with subtle paper grain texture, elegant composition, generous negative space, limited palette of deep navy, vermilion red, warm gold and cream. Sophisticated, calm, magazine quality. No text, no letters, no numbers, no currency symbols, no logos, no flags, no recognizable faces.
```

- 記事の本文や出典の文章は貼らない。主題を自分の言葉で短く書く。
- 実在の人物、企業名、ブランド名、商品名は書かない。企業は建物・製品・記号で表す。
- 事故、災害、犯罪、死傷者の出た出来事の記事には使わない（実際の場面と受け取られるおそれがある）。その回の次の記事にする。

## 確かめること（1つでも当てはまれば使わない）

- 文字、数字、文字のような模様、ロゴ、国旗がある
- 実在の人物に見える顔がある
- 記事と逆の意味に見える（減る話で増えている、など）
- その国に無い景色や、記事に無い出来事を描いている
- 手や体、建物、船の形が明らかにおかしい

描き直しは1記事につき1回まで。2回目もだめなら、いまのイラストのまま出す。

サイトでは、この絵の下に「イラスト：AIで作成」と自動で出る（Canva の規約で、人が描いたように見せることは禁止されている）。
