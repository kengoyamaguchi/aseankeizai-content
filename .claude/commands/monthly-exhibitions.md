---
model: sonnet
description: 東南アジア経済新聞の展示会カレンダー（月1回、毎月10日ごろ）。EXHIBITIONS.md の手順を実行する
argument-hint: "[対象月 YYYY-MM（省略時は翌々月）]"
---

東南アジア経済新聞の展示会カレンダーを1回分、最後までやり切る。対象月：$ARGUMENTS（空なら `EXHIBITIONS.md` のとおり翌々月）。

1. `CLAUDE.md`、`EXHIBITIONS.md`、`docs/lessons.md` を読む。手順・記事の形式・守ることの正は `EXHIBITIONS.md`。
2. `git pull --rebase origin main`、`python3 scripts/run_lock.py acquire A`（ほかの実行中なら30分待ってからもう一度。取れなければ終了）。
3. `EXHIBITIONS.md` の「展示会データ」と「実行手順」を順に行う。国ごとの調査は `researcher` エージェントを国ごとに並行して呼んでよい（依頼には「展示会の調査。主催者・会場の公式ページで日程・会場・主催者を確かめ、URL を返す」と明記する）。
   取得できないサイトの扱いは `CLAUDE.md` のとおり（robots で禁止のサイトは Chrome でも読まない）。
4. 書いた記事は `fact-checker` エージェントに渡し、日程・会場・主催者を公式ページと突き合わせる。
5. `python3 scripts/validate.py articles/YYYY-MM-DD` と `python3 scripts/validate_trade_shows.py` がすべて OK になるまで直す。
6. `python3 scripts/build_feed.py` → `git pull --rebase origin main` → `git add articles images trade-shows feed.json runs` → commit（メッセージは `EXHIBITIONS.md` のとおり）→ `git push origin main`。
7. `runs/YYYY-MM-DD.md` に `## 実行 HH:MM（展示会カレンダー）` として、書いた記事、追加・削除した展示会の数、読めなかったサイト、結果を追記して、同じ commit に入れる。
8. `python3 scripts/run_lock.py release`。

メッセージ、Slack、メールは送らない。
