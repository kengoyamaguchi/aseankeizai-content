#!/usr/bin/env python3
"""/japan-news の手順が抜けていないかを確かめる（push の前に必ず通す）。

  python3 scripts/check_japan_news_run.py --targets   # 今回扱うべき対象日を出す（前日＋直近7日で、まだ全手順を通していない日）
  python3 scripts/check_japan_news_run.py             # 今日の記録（runs/YYYY-MM-DD.md の最後の「日本企業ニュース」の節）を検査

runs/ のファイル名は実行日。対象日は節の「対象日：YYYY-MM-DD、YYYY-MM-DD」の行から読む。
「未実施」「未確認」「省略」がある節の対象日は、済んだものと数えない（次の実行が拾う）。
"""
import argparse
import datetime as dt
import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
JST = dt.timezone(dt.timedelta(hours=9))
LABELS = ["自動収集の候補", "大企業の巡回", "取れない社の検索", "WebSearch", "PR TIMES 本文検索", "VRITIMES"]
SKIPPED = re.compile(r"未実施|未確認|省略|一覧のみ")


def sections(day: dt.date) -> list[str]:
    p = ROOT / "runs" / f"{day}.md"
    if not p.exists():
        return []
    parts = re.split(r"(?m)^(?=## )", p.read_text(encoding="utf-8"))
    return [s for s in parts if re.match(r"## 実行 .*日本企業ニュース", s)]


def scope(sec: str) -> str:
    m = re.search(r"### 探した範囲\n(.*?)(?=\n###|\Z)", sec, re.S)
    return m.group(1) if m else ""


def dates(sec: str) -> set[str]:
    m = re.search(r"(?m)^対象日：(.*)$", sec)
    return set(re.findall(r"\d{4}-\d{2}-\d{2}", m.group(1))) if m else set()


def targets(today: dt.date, skip_last: bool = False) -> list[str]:
    covered: set[str] = set()
    for i in range(8):
        secs = sections(today - dt.timedelta(days=i))
        if i == 0 and skip_last:
            secs = secs[:-1]
        for s in secs:
            if scope(s) and not SKIPPED.search(scope(s)):
                covered |= dates(s)
    want = [(today - dt.timedelta(days=i)).isoformat() for i in range(7, 0, -1)]
    return [d for d in want if d not in covered]


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--targets", action="store_true")
    a = ap.parse_args()
    today = dt.datetime.now(JST).date()
    if a.targets:
        t = targets(today)
        if t:
            print("今回の対象日：" + "、".join(t))
            print(f"候補の収集と巡回は --days {(today - dt.date.fromisoformat(t[0])).days}")
        else:
            print("今回の対象日：なし（直近7日はすべて全手順を通した）")
        return 0

    secs = sections(today)
    if not secs:
        print(f"NG runs/{today}.md に「## 実行 HH:MM（日本企業ニュース）」の節が無い")
        return 1
    sec, sc, errors = secs[-1], scope(secs[-1]), []
    for lab in LABELS:
        if not re.search(re.escape(lab) + r"：\s*\S", sc):
            errors.append(f"「探した範囲」に「{lab}：」が無い")
    for m in SKIPPED.finditer(sc):
        errors.append(f"「探した範囲」に「{m.group(0)}」がある。その手順を実行してから書き直す")
    companies = json.loads((ROOT / "config" / "japan-watchlist.json").read_text(encoding="utf-8"))["companies"]
    need = sum(1 for c in companies if c.get("search"))
    m = re.search(r"取れない社の検索：\s*(\d+)\s*/\s*(\d+)社", sc)
    if not m or int(m.group(1)) < need:
        errors.append(f"「取れない社の検索：{need}/{need}社」になっていない（全社を検索する）")
    missing = [d for d in targets(today, skip_last=True) if d not in dates(sec)]
    if missing:
        errors.append("「対象日：」の行に無い対象日がある：" + "、".join(missing))
    for e in errors:
        print("NG " + e)
    if not errors:
        print("OK 手順の抜けなし")
    return 1 if errors else 0


if __name__ == "__main__":
    sys.exit(main())
