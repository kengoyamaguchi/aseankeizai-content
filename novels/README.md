# 小説

サイトの「小説」（/novel/）に載せる作品。1作品1フォルダ。

- `<作品>/work.json` … 題、あらすじ、登場人物、登録の位置（gates）、各話の一覧（巻・話・題・ページ数）
- `<作品>/episodes/<巻>-<話>.html` … 1話1ファイル。ページの区切りは `<!--nextpage-->`。挿絵は `images/<名前>.jpg` で参照する
- `<作品>/images/` … 挿絵（横1200px）、表紙 cover.jpg、正方形 thumb.jpg、横長 banner.jpg（OGP）

`site/scripts/prepare-content.mjs` がビルドの前に `site/generated/novels.json` と `site/public/novels/` を作る。

登録の位置（gates）：`step` 1 はメール登録、2 は3つの質問。`file` の話の `page` ページ目から先が、その登録を済ませた人だけに見える。
