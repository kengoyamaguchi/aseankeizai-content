#!/usr/bin/env python3
"""日次点検の数字を出す（仕様書 8.1）。読み取りだけで、何も書き換えない。

使い方: python3 scripts/audit_day.py [YYYY-MM-DD] [--no-site]
- その日（JST）の国別本数と、下限5本に届かない国
- 公開時刻の空白（3時間以上あいた時間帯）
- runs/YYYY-MM-DD.md の実行の回数と、各回の結果の行
- その日の push 回数（git log の Articles コミット）
- サイトとの突き合わせ：公開時刻を過ぎた記事の slug がサイトに出ているか
  （https://aseankeizai.jp/news-sitemap.xml。直近48時間の公開済みの記事だけが載る。予約記事は載らない）
"""
import json, re, subprocess, sys, urllib.parse, urllib.request
from collections import Counter
from datetime import datetime, timedelta, timezone
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
JST = timezone(timedelta(hours=9))
SITE = "https://aseankeizai.jp/news-sitemap.xml"
GAP = timedelta(hours=3)


def site_slugs(day):
    """サイトに出ている記事の slug。直近48時間ぶんだけが載るので、当日の点検に使う。
    day は引数の形をそろえるために受け取るだけで、サイト側では絞り込めない。"""
    req = urllib.request.Request(SITE, headers={"User-Agent": "aseankeizai-audit/1.0"})
    with urllib.request.urlopen(req, timeout=30) as r:
        xml = r.read().decode("utf-8")
    out = set()
    for loc in re.findall(r"<loc>([^<]+)</loc>", xml):
        out.add(urllib.parse.unquote(loc.rstrip("/").rsplit("/", 1)[-1]))
    return out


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

    # 直近7日の推移。1日だけ見ても気づけないので、落ち込みはここで出す
    # （2026-12-16 の59本から12-19 の20本まで落ちたのが数日気づかれなかった）
    hist = []
    for i in range(1, 8):
        d = (datetime.fromisoformat(day + "T12:00:00+09:00") - timedelta(days=i)).date().isoformat()
        hist.append((d, len(list((ROOT / "articles" / d).glob("*.json")))))
    hist.reverse()
    if hist:
        print("直近7日の本数: " + " ".join(f"{d[5:]}:{n}" for d, n in hist) + f" → {day[5:]}:{len(arts)}")
        past = [n for _, n in hist if n]
        if past:
            avg = sum(past) / len(past)
            if len(arts) < avg * 0.7 and now.hour >= 22:
                print(f"  注意: 直近7日の平均 {avg:.0f}本に対し今日は {len(arts)}本（7割未満）。"
                      f"実行ログの「見送った候補」と「読めなかったサイト」を見て、docs/sources.md を直す")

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
        print(f"  サイトに出ていない疑い: {s}（Vercel の再生成は最大5分。それでも出なければ build を確認）")


if __name__ == "__main__":
    main()
