#!/usr/bin/env python3
"""日本企業ニュースの候補を、抜け漏れなく集める（毎時の自動収集）。

情報源（すべて発表元が自分で出したもの。ここで集めるのは「候補」で、載せるかは /japan-news が一次情報を開いて決める）
  1. PR TIMES の全新着（https://prtimes.jp/index.rdf 。直近約4〜5時間・200件。毎時見れば全件を通る）
  2. @Press の新着（https://www.atpress.ne.jp/rss/index.rdf 。約3日分）
  3. Dream News の新着（https://www.dreamnews.jp/rss/ 。約3日分）
  4. 大企業・公的機関のニュースリリース一覧（config/japan-watchlist.json。japan_news_watch.py と同じ）

絞り込みは2段
  - 段1：見出し・要約・社名に東南アジアの語（国名・都市名・ハラル・特定技能 など）があれば候補
  - 段2：段1に当たらなくても、海外を示す語（海外・現地法人・進出・訪日・外国人材 など）があれば
          発表ページの本文を開き、本文に東南アジアの語があれば候補（1回あたり最大 --deep 件、1秒間隔）

  python3 scripts/japan_news_collect.py --out <dir>        # 収集して <dir>/YYYY-MM-DD.jsonl に追記（GitHub Actions が毎時）
  python3 scripts/japan_news_collect.py --show [--days 3]  # 収集済みの候補を表示（origin/candidates ブランチから読む）

候補は main ではなく `candidates` ブランチの japan-news-candidates/ に置く（main の履歴とサイトのビルドを汚さない）。
"""
import argparse
import datetime as dt
import json
import re
import subprocess
import sys
import time
import urllib.parse
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import japan_news_watch as W  # noqa: E402

ROOT = Path(__file__).resolve().parent.parent
JST = W.JST
FEEDS = [
    ("PR TIMES", "https://prtimes.jp/index.rdf"),
    ("@Press", "https://www.atpress.ne.jp/rss/index.rdf"),
    ("Dream News", "https://www.dreamnews.jp/rss/"),
]
# 段2：海外を示す語（これがあれば本文まで見る）
OVERSEAS = [
    "海外", "現地法人", "子会社", "合弁", "進出", "アジア", "グローバル", "輸出", "越境", "国際", "提携", "MOU", "覚書",
    "訪日", "インバウンド", "外国人", "外国籍", "留学生", "多言語", "免税", "ムスリム", "ハラ", "就航", "直行便", "旅行博",
    "海外拠点", "工場", "出店", "Global", "Asia", "overseas",
]
# 明らかな対象外（市場調査レポートの宣伝など）
NOISE = re.compile(r"世界市場|市場規模|市場調査|調査レポート|調査資料|マーケットリサーチ")
BODY_RE = re.compile(r"<(?:div|section|article)[^>]*class=\"[^\"]*(?:rich-text|press-release-body|release-body|article-body|r-body|newsBody)[^\"]*\"[^>]*>(.*)", re.S | re.I)


def feed_items(name: str, url: str) -> list[dict]:
    if not W.allowed(url):
        return []
    xml = W.fetch(url)
    items = []
    for m in re.finditer(r"<item\b.*?</item>", xml, re.S):
        block = m.group(0)

        def tag(t):
            mm = re.search(rf"<{t}[^>]*>(.*?)</{t}>", block, re.S)
            return W.clean(re.sub(r"<!\[CDATA\[|\]\]>", "", mm.group(1))) if mm else ""
        when = W.find_date(tag("dc:date") or "")
        if not when and tag("pubDate"):
            try:
                when = dt.datetime.strptime(tag("pubDate")[:25].strip(), "%a, %d %b %Y %H:%M:%S").date()
            except ValueError:
                when = None
        items.append({"source": name, "title": tag("title"), "url": tag("link"), "company": tag("dc:corp"),
                      "summary": tag("description")[:300], "date": when.isoformat() if when else None})
    return items


def watch_items() -> list[dict]:
    import concurrent.futures as cf
    companies = json.loads((ROOT / "config" / "japan-watchlist.json").read_text(encoding="utf-8"))["companies"]
    with cf.ThreadPoolExecutor(max_workers=12) as ex:
        results = list(ex.map(W.collect, companies))
    out = []
    for r in results:
        for i in r["items"]:
            if i["date"]:
                out.append({"source": "自社サイト", "title": i["title"], "url": i["url"], "company": r["name"],
                            "summary": "", "date": i["date"].isoformat()})
    return out


def sea_hits(text: str) -> list[str]:
    t = W.FALSE_TAI.sub("", text)
    return sorted({k for k in W.KEYWORDS if k.lower() in t.lower()})


def body_text(url: str) -> str:
    if not W.allowed(url):
        return ""
    page = W.fetch(url)
    m = BODY_RE.search(page)
    return W.clean((m.group(1) if m else page)[:200000])


def collect(out_dir: Path, deep_max: int) -> None:
    out_dir.mkdir(parents=True, exist_ok=True)
    seen_file = out_dir / "seen.txt"
    seen = {}
    if seen_file.exists():
        for line in seen_file.read_text(encoding="utf-8").splitlines():
            d, _, u = line.partition(" ")
            seen[u] = d
    today = dt.datetime.now(JST).date()
    keep_from = (today - dt.timedelta(days=10)).isoformat()

    items, errors = [], []
    for name, url in FEEDS:
        try:
            items += feed_items(name, url)
        except Exception as e:  # noqa: BLE001
            errors.append(f"{name}: {type(e).__name__}: {e}"[:150])
    items += watch_items()

    new_cands, deep_done = [], 0
    for it in items:
        if not it["url"] or it["url"] in seen:
            continue
        if it["date"] and it["date"] < (today - dt.timedelta(days=3)).isoformat():
            seen[it["url"]] = today.isoformat()
            continue
        head = " ".join([it["title"], it["summary"], it["company"]])
        if NOISE.search(it["title"]):
            seen[it["url"]] = today.isoformat()
            continue
        hits = sea_hits(head)
        match = "見出し・要約" if hits else None
        if not hits and any(k.lower() in head.lower() for k in OVERSEAS):
            if deep_done >= deep_max:
                continue  # 次の回に回す（seen に入れない）
            deep_done += 1
            try:
                text = body_text(it["url"])
                hits = sea_hits(text)
                if hits:
                    match = "本文"
                    k = hits[0]
                    pos = W.FALSE_TAI.sub("", text).lower().find(k.lower())
                    it["summary"] = text[max(0, pos - 80):pos + 120]
            except Exception as e:  # noqa: BLE001
                errors.append(f"本文 {it['url']}: {type(e).__name__}"[:150])
                continue
            time.sleep(1)
        seen[it["url"]] = today.isoformat()
        if hits:
            new_cands.append({**it, "hits": hits, "match": match, "found": dt.datetime.now(JST).isoformat(timespec="minutes")})

    with (out_dir / f"{today.isoformat()}.jsonl").open("a", encoding="utf-8") as f:
        for c in new_cands:
            f.write(json.dumps(c, ensure_ascii=False) + "\n")
    seen_file.write_text("".join(f"{d} {u}\n" for u, d in seen.items() if d >= keep_from), encoding="utf-8")
    log = out_dir / "log.txt"
    lines = log.read_text(encoding="utf-8").splitlines()[-300:] if log.exists() else []
    lines.append(f"{dt.datetime.now(JST).isoformat(timespec='minutes')} 見た {len(items)}件 新しい候補 {len(new_cands)}件 本文を見た {deep_done}件"
                 + (f" 失敗: {' / '.join(errors)}" if errors else ""))
    log.write_text("\n".join(lines) + "\n", encoding="utf-8")
    print(lines[-1])


def show(days: int, as_json: bool) -> None:
    subprocess.run(["git", "-C", str(ROOT), "fetch", "-q", "origin", "candidates"], check=False)
    today = dt.datetime.now(JST).date()
    cands = []
    for i in range(days + 1):
        day = (today - dt.timedelta(days=i)).isoformat()
        r = subprocess.run(["git", "-C", str(ROOT), "show", f"origin/candidates:japan-news-candidates/{day}.jsonl"],
                           capture_output=True, text=True)
        cands += [json.loads(line) for line in r.stdout.splitlines() if line.strip()]
    # 既に載せた出典は除く
    used = set()
    for p in (ROOT / "japan-news").glob("*/*.json"):
        try:
            used |= {s["url"] for s in json.loads(p.read_text(encoding="utf-8")).get("sources", [])}
        except Exception:  # noqa: BLE001
            pass
    cands = [c for c in cands if c["url"] not in used]
    cands.sort(key=lambda c: (c.get("date") or "", c["found"]), reverse=True)
    if as_json:
        print(json.dumps(cands, ensure_ascii=False, indent=1))
        return
    r = subprocess.run(["git", "-C", str(ROOT), "show", "origin/candidates:japan-news-candidates/log.txt"],
                       capture_output=True, text=True)
    last = r.stdout.strip().splitlines()[-1:] if r.stdout.strip() else ["（収集の記録なし）"]
    print(f"== 日本企業ニュースの候補（直近{days}日、未掲載 {len(cands)}件）最後の収集: {last[0]}")
    for c in cands:
        print(f"{c.get('date')} | {c['source']} | {c['company']} | {c['title']} | {c['url']}  [{c['match']}: {'・'.join(c['hits'][:4])}]")


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("--out")
    ap.add_argument("--deep", type=int, default=60)
    ap.add_argument("--show", action="store_true")
    ap.add_argument("--days", type=int, default=2)
    ap.add_argument("--json", action="store_true")
    a = ap.parse_args()
    if a.show:
        show(a.days, a.json)
    elif a.out:
        collect(Path(a.out), a.deep)
    else:
        ap.error("--out <dir> か --show を指定する")


if __name__ == "__main__":
    main()
