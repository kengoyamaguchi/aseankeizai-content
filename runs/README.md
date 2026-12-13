# 実行ログ

`runs/YYYY-MM-DD.md` に、1回の実行（`/daily-run`、`/monthly-exhibitions`）ごとに追記する。形は `.claude/commands/daily-run.md` の手順12。
記事と同じ commit に入れる。`runs/.lock` は同時実行を防ぐロックで、commit しない（`.gitignore`）。
日次点検は `python3 scripts/audit_day.py [YYYY-MM-DD]` でこの記録と公開本数・サイトを突き合わせる。記録が無い回は起動に失敗したとみなす。
