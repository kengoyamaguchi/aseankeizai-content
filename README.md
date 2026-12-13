# 東南アジア経済新聞 記事フィード

Claude の定期タスクが記事を書いて `articles/YYYY-MM-DD/<slug>.json` に置き、`feed.json` にまとめて push します。
GitHub Actions（`wp-import`）が毎時 `feed.json` を読み、WordPress（https://aseankeizai.jp ）へ slug で上書き投稿します。
各記事は `publishAt` の時刻に公開されます（未来なら予約投稿）。
記事の手順とルールは `CLAUDE.md` が正です。

## Claude Code での記事制作（2026-12〜）

パソコン上の Claude Code が `/daily-run`（`.claude/commands/daily-run.md`）で1回の実行（調査・執筆・照合・検査・push・記録）をやり切ります。
展示会カレンダーは `/monthly-exhibitions`。調査は `.claude/agents/researcher.md`、保存前の照合は `.claude/agents/fact-checker.md`。

| スクリプト | 役割 |
|---|---|
| `scripts/preflight.py` | 実行の開始時に、今日の国別本数・上限・優先国・直近30日・直近7日の偏りを出す |
| `scripts/run_lock.py` | 同時実行を防ぐロック（`runs/.lock`） |
| `scripts/validate.py` | 公開ルールの検査。出典の鮮度、相場の週上限、`lint_numbers.py`、`lint_illust.js` を含む |
| `scripts/lint_numbers.py` | 円換算の検算（`config/rates.json`）、見出し・リード・dataFigure・チャートと本文の数字の突き合わせ |
| `scripts/lint_illust.js` | イラストの旗竿・端の切れ・重なり・海の中の陸の物・浮いた部品 |
| `scripts/audit_day.py` | 日次点検：本数、空白、実行ログ、サイトとの slug 突き合わせ |
| `scripts/hooks/pre_push.py` | Claude Code の push 前フック。push する記事が validate を通らなければ止める |

実行ログは `runs/YYYY-MM-DD.md`、日次点検からの注意は `docs/lessons.md`。端末の準備は `docs/setup.md`。
WordPress の認証情報は GitHub Secrets だけに置き、パソコン側には持たせません。
