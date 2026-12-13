#!/usr/bin/env python3
"""日次点検の数字を出す（仕様書 8.1）。読み取りだけで、何も書き換えない。

使い方: python3 scripts/audit_day.py [YYYY-MM-DD] [--no-site]
- その日（JST）の国別本数と、下限5本に届かない国
- 公開時刻の空白（3時間以上あいた時間帯）
- runs/YYYY-MM-DD.md の実行の回数と、各回の結果の行
- その日の push 回数（git log の Articles コミット）
- サイトとの突き合わせ：公開時刻を過ぎた記事の slug が WordPress にあるか
  （https://aseankeizai.jp/wp-json/wp/v2/posts。公開済みの投稿だけが見える。予約投稿は数えない）
"""
import json, re, subprocess, sys, urllib.parse, urllib.request
from collections import Counter
from datetime import datetime, timedelta, timezone
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
JST = timezone(timedelta(hours=9))
SITE = "https://aseankeizai.jp/wp-json/wp/v2/posts"
GAP = timedelta(hours=3)


def site_slugs(day):
    start = datetime.fromisoformat(day + "T00:00:00+09:00")
    end = start + timedelta(days=1)
    slugs, page = set(), 1
    while True:
        q = urllib.parse.urlencode({"after": start.isoformat(), "before": end.isoformat(), "per_page": 100,
                                    "page": page, "_fields": "slug,date,status"})
        req = urllib.request.Request(f"{SITE}?{q}", headers={"User-Agent": "aseankeizai-audit/1.0"})
        with urllib.request.urlopen(req, timeout=30) as r:
            items = json.loads(r.read().decode("utf-8"))
            total_pages = int(r.headers.get("X-WP-TotalPages", "1"))
        slugs |= {urllib.parse.unquote(i["slug"]) for i in items}
        if page >= total_pages:
            return slugs
        page += 1


def main():
    args = [a for a in sys.argv[1:] if not a.startswith("--")]
    now = datetime.now(JST)
    day = args[0] if args else now.date().isoformat()
    tax = json.loads((ROOT / "taxonomy.json").read_text(encoding="utf-8"))
    countries = [c["name"] for c in tax["countries"]]

    arts = []
    for p in sorted((ROOT / "articles" / day).glob("*.json")):
        try:
            a = json.loads(p.read_text(encoding="utf-8"))
            arts.append((datetime.fromisoformat(a["publishAt"]), a["slug"], a.get("country", "")))
        except Exception as e:
            print(f"読めない記事: {p.name}: {e}")
    arts.sort()
    cnt = Counter(c for _, _, c in arts)
    print(f"== 日次点検 {day}（{now.isoformat(timespec='minutes')} 時点）==")
    print(f"本数 {len(arts)}: " + ", ".join(f"{c} {cnt[c]}" for c in countries))
    short = [c for c in countries if cnt[c] < 5]
    print("下限5本に届かない国: " + (", ".join(short) or "なし"))

    # 空白（その日の 06:00〜24:00 で、公開時刻が3時間以上あいた所）
    day0 = datetime.fromisoformat(day + "T06:00:00+09:00")
    marks = [day0] + [t for t, _, _ in arts if t >= day0] + [min(day0 + timedelta(hours=18), now)]
    gaps = [(a, b) for a, b in zip(marks, marks[1:]) if b - a >= GAP]
    print("3時間以上の空白: " + (", ".join(f"{a:%H:%M}〜{b:%H:%M}" for a, b in gaps) or "なし"))

    log = ROOT / "runs" / f"{day}.md"
    if log.exists():
        text = log.read_text(encoding="utf-8")
        runs = re.findall(r"^## 実行.*$", text, re.M)
        results = re.findall(r"^### 結果\s*\n(.+)$", text, re.M)
        print(f"実行ログ: {len(runs)}回（runs/{day}.md）")
        for h, r in zip(runs, results + [""] * len(runs)):
            print(f"  {h[3:]} → {r.strip()}")
    else:
        print(f"実行ログ: なし（runs/{day}.md が無い。起動に失敗した回は記録が残らない）")

    try:
        out = subprocess.run(["git", "-C", str(ROOT), "log", f"--since={day}T00:00:00+09:00",
                              f"--until={day}T23:59:59+09:00", "--format=%s"], capture_output=True, text=True).stdout
        pushes = [l for l in out.splitlines() if l.startswith("Articles ")]
        print(f"Articles のコミット: {len(pushes)}回")
    except Exception as e:
        print(f"git log を読めない: {e}")

    if "--no-site" in sys.argv:
        return
    try:
        pub_from = datetime.fromisoformat((ROOT / "config" / "publish_from.txt").read_text().strip())
    except Exception:
        pub_from = None
    due = [s for t, s, _ in arts if t <= now and (pub_from is None or t >= pub_from)]
    try:
        live = site_slugs(day)
    except Exception as e:
        print(f"サイトを読めない（{e}）。突き合わせは飛ばした")
        return
    missing = [s for s in due if s not in live]
    print(f"サイト: 公開時刻を過ぎた記事 {len(due)}本のうち、サイトにある {len(due) - len(missing)}本")
    for s in missing:
        print(f"  取り込み漏れの疑い: {s}（wp-import を手動実行する。下書きのままなら IMPORT_MODE を確認）")


if __name__ == "__main__":
    main()
