#!/usr/bin/env python3
"""1回の実行（/daily-run）の開始時に、今日の状況を一度に出す。

使い方: python3 scripts/preflight.py [--json]
- 今日（JST）の国別本数と、上限10本・下限5本に対する残り
- 今回優先する国（5本未満の国から、少ない順）
- 直近7日の国別・分野別の偏り、直近30日の記事一覧（scripts/recent_slugs.py の出力）
- 直近7日の相場の記事（国ごとに週1本まで）
- config/rates.json の日付、runs/.lock、今日の実行ログの回数
全国が10本に達していれば最後に「ALL_FULL」と出し、終了コード3で終わる（何も書かずに終了する合図）。
"""
import json, re, subprocess, sys
from collections import Counter
from datetime import datetime, timedelta, timezone
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
JST = timezone(timedelta(hours=9))
MAX, MIN = 10, 5
sys.path.insert(0, str(Path(__file__).resolve().parent))
from validate import MARKET  # noqa: E402


def load(p):
    try:
        return json.loads(p.read_text(encoding="utf-8"))
    except Exception:
        return None


def main():
    as_json = "--json" in sys.argv
    now = datetime.now(JST)
    today = now.date().isoformat()
    tax = load(ROOT / "taxonomy.json")
    countries = [c["name"] for c in tax["countries"]]

    today_counts, today_pairs = Counter(), set()
    for p in sorted((ROOT / "articles" / today).glob("*.json")):
        a = load(p)
        if a:
            today_counts[a.get("country", "")] += 1
            today_pairs.add((a.get("country", ""), a.get("category", "")))

    market7 = []
    for p in (ROOT / "articles").glob("*/*.json"):
        a = load(p)
        try:
            t = datetime.fromisoformat(a["publishAt"])
        except Exception:
            continue
        if now - timedelta(days=7) <= t and MARKET.search(a.get("title", "")):
            market7.append((a["publishAt"][:10], a.get("country", ""), a.get("title", "")))

    need = sorted([c for c in countries if today_counts[c] < MIN], key=lambda c: today_counts[c])
    room = [c for c in countries if MIN <= today_counts[c] < MAX]
    full = [c for c in countries if today_counts[c] >= MAX]

    rates = load(ROOT / "config" / "rates.json") or {}
    rates_age = None
    try:
        rates_age = (now.date() - datetime.fromisoformat(rates["date"]).date()).days
    except Exception:
        pass
    lock = ROOT / "runs" / ".lock"
    log = ROOT / "runs" / f"{today}.md"
    runs_today = len(re.findall(r"^## 実行", log.read_text(encoding="utf-8"), re.M)) if log.exists() else 0

    info = {
        "now": now.isoformat(timespec="minutes"), "today": today,
        "counts": {c: today_counts[c] for c in countries},
        "priority": need, "room": room, "full": full,
        "todayPairs": sorted(f"{c}×{k}" for c, k in today_pairs),
        "market7": market7, "ratesDate": rates.get("date"), "ratesAgeDays": rates_age,
        "lock": lock.read_text(encoding="utf-8").strip() if lock.exists() else None,
        "runsToday": runs_today, "allFull": len(full) == len(countries),
    }
    if as_json:
        print(json.dumps(info, ensure_ascii=False, indent=2))
        sys.exit(3 if info["allFull"] else 0)

    print(f"== preflight {info['now']}（JST）==")
    print("今日の国別本数（上限10・下限5）: " + ", ".join(f"{c} {today_counts[c]}" for c in countries))
    print("優先（5本未満、少ない順）: " + (", ".join(f"{c}（あと{MIN - today_counts[c]}本で5本）" for c in need) or "なし"))
    print("書いてよい（5〜9本）: " + (", ".join(room) or "なし"))
    print("上限（10本、書かない）: " + (", ".join(full) or "なし"))
    if today_pairs:
        print("今日すでにある 国×分野: " + ", ".join(info["todayPairs"]))
    print("直近7日の相場の記事（国ごとに週1本まで）: " + ("; ".join(f"{d} {c} {t}" for d, c, t in sorted(market7)) or "なし"))
    if rates_age is None:
        print("config/rates.json: 読めない → 手順どおり作り直す")
    elif rates_age > 7:
        print(f"config/rates.json: {rates['date']}（{rates_age}日前）→ 7日を過ぎたので今回更新する")
    else:
        print(f"config/rates.json: {rates['date']}（{rates_age}日前）")
    print(f"runs/.lock: {info['lock'] or 'なし'}")
    print(f"今日の実行ログ: {runs_today}回分（runs/{today}.md）")
    print()
    sys.stdout.flush()
    subprocess.run([sys.executable, str(ROOT / "scripts" / "recent_slugs.py")])
    if info["allFull"]:
        print("\nALL_FULL（全国が10本。何も書かずに終了する）")
        sys.exit(3)


if __name__ == "__main__":
    main()
