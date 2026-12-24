#!/usr/bin/env python3
"""日本企業ニュース：PR TIMES を使わない大企業のニュースリリースを、各社のサイトから直接集める。

config/japan-watchlist.json の各社のニュース一覧（RSS があれば RSS）を開き、
直近の発表のうち、見出しに東南アジアに関わる語があるものを候補として出す。
候補は「手がかり」。載せるかどうかは、発表ページを開いて /japan-news の手順4で判定する。

  python3 scripts/japan_news_watch.py              # 直近3日の候補
  python3 scripts/japan_news_watch.py --days 7     # 直近7日
  python3 scripts/japan_news_watch.py --all        # 見出しの語で絞らない（日付だけ）
  python3 scripts/japan_news_watch.py --check      # 各社の一覧が取れるか（取れた件数・日付の有無）
  python3 scripts/japan_news_watch.py --json

標準ライブラリだけで動く。robots.txt で禁止のページは開かない。
"""
import argparse
import concurrent.futures as cf
import datetime as dt
import html
import json
import re
import sys
import urllib.parse
import urllib.request
import urllib.robotparser
import xml.etree.ElementTree as ET
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
UA = "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131 Safari/537.36"
JST = dt.timezone(dt.timedelta(hours=9))

KEYWORDS = [
    "インドネシア", "タイ", "ベトナム", "マレーシア", "シンガポール", "フィリピン", "カンボジア", "ミャンマー", "ラオス", "ブルネイ",
    "東南アジア", "ASEAN", "アセアン", "ジャカルタ", "バンコク", "ハノイ", "ホーチミン", "マニラ", "クアラルンプール", "プノンペン",
    "ヤンゴン", "ビエンチャン", "スラバヤ", "ダナン", "セブ", "ペナン", "ジョホール", "バタム",
    "Indonesia", "Thailand", "Vietnam", "Viet Nam", "Malaysia", "Singapore", "Philippines", "Cambodia", "Myanmar", "Laos", "Brunei",
    "Southeast Asia", "ハラル", "ハラール", "ムスリム", "特定技能", "技能実習", "育成就労",
]
# 「タイ」の誤ヒット
FALSE_TAI = re.compile(r"[ァ-ヶー]タイ|タイ[ァ-ヶー]")  # 「タイ」がカタカナ語の一部（タイヤ・マルタイ・ジチタイ など）

DATE_PATTERNS = [
    re.compile(r"(20\d\d)\s*年\s*(\d{1,2})\s*月\s*(\d{1,2})\s*日"),
    re.compile(r"(20\d\d)[./\-](\d{1,2})[./\-](\d{1,2})"),
    re.compile(r"(20\d\d)(\d\d)(\d\d)"),  # URL 中の 20261218 など
]
A_RE = re.compile(r"<a\b[^>]*?href\s*=\s*[\"']([^\"'#]+)[\"'][^>]*>(.*?)</a>", re.S | re.I)
TAG_RE = re.compile(r"<[^>]+>")
RSS_LINK_RE = re.compile(r"<link\b[^>]*type=[\"']application/(?:rss|atom)\+xml[\"'][^>]*>", re.I)
HREF_RE = re.compile(r"href=[\"']([^\"']+)[\"']", re.I)

_robots: dict[str, urllib.robotparser.RobotFileParser | None] = {}


def allowed(url: str) -> bool:
    p = urllib.parse.urlsplit(url)
    base = f"{p.scheme}://{p.netloc}"
    if base not in _robots:
        rp = urllib.robotparser.RobotFileParser()
        try:
            req = urllib.request.Request(base + "/robots.txt", headers={"User-Agent": UA})
            with urllib.request.urlopen(req, timeout=10) as r:
                rp.parse(r.read().decode("utf-8", "replace").splitlines())
        except Exception:  # noqa: BLE001  robots.txt が無い・読めない＝制限なしとして扱う
            rp = None
        _robots[base] = rp
    rp = _robots[base]
    return True if rp is None else rp.can_fetch(UA, url)


def fetch(url: str) -> str:
    req = urllib.request.Request(url, headers={"User-Agent": UA, "Accept-Language": "ja,en;q=0.8"})
    with urllib.request.urlopen(req, timeout=20) as r:
        raw = r.read()
        charset = r.headers.get_content_charset()
    if not charset:
        m = re.search(rb"charset=[\"']?([A-Za-z0-9_\-]+)", raw[:3000])
        charset = m.group(1).decode() if m else "utf-8"
    try:
        return raw.decode(charset, "replace")
    except LookupError:
        return raw.decode("utf-8", "replace")


def find_date(text: str) -> dt.date | None:
    text = re.sub(r"令和\s*(\d{1,2}|元)\s*年", lambda m: f"{2018 + (1 if m.group(1) == '元' else int(m.group(1)))}年", text)
    for pat in DATE_PATTERNS:
        for m in pat.finditer(text):
            y, mo, d = map(int, m.groups())
            try:
                day = dt.date(y, mo, d)
            except ValueError:
                continue
            if dt.date(2020, 1, 1) <= day <= dt.date.today() + dt.timedelta(days=1):
                return day
    return None


def last_date(text: str) -> dt.date | None:
    """テキストの中で一番後ろ（＝リンクに一番近い）日付"""
    best, pos = None, -1
    for pat in DATE_PATTERNS[:2]:
        for m in pat.finditer(text):
            try:
                day = dt.date(*map(int, m.groups()))
            except ValueError:
                continue
            if m.start() > pos and dt.date(2020, 1, 1) <= day <= dt.date.today() + dt.timedelta(days=1):
                best, pos = day, m.start()
    return best


def clean(s: str) -> str:
    return re.sub(r"\s+", " ", html.unescape(TAG_RE.sub(" ", s))).strip()


def parse_feed(xml_text: str) -> list[dict]:
    items = []
    root = ET.fromstring(xml_text.encode("utf-8") if isinstance(xml_text, str) else xml_text)
    for el in root.iter():
        tag = el.tag.split("}")[-1]
        if tag not in ("item", "entry"):
            continue
        get = {c.tag.split("}")[-1]: c for c in el}
        title = clean(get["title"].text or "") if "title" in get else ""
        link = ""
        if "link" in get:
            link = (get["link"].text or get["link"].get("href") or "").strip()
        when = None
        for k in ("pubDate", "published", "updated", "date"):
            if k in get and get[k].text:
                t = get[k].text.strip()
                try:
                    when = dt.datetime.strptime(t[:25].strip(), "%a, %d %b %Y %H:%M:%S").date()
                except ValueError:
                    when = find_date(t)
                if when:
                    break
        items.append({"title": title, "url": link, "date": when})
    return items


def parse_html(page: str, base: str) -> list[dict]:
    items, seen = [], set()
    for m in A_RE.finditer(page):
        href, inner = m.group(1).strip(), m.group(2)
        title = clean(inner)
        if len(title) < 8 or href.startswith(("javascript:", "mailto:")):
            continue
        url = urllib.parse.urljoin(base, html.unescape(href))
        if url in seen or url.rstrip("/") == base.rstrip("/"):
            continue
        seen.add(url)
        # 日付：見出しの中 → URL → リンクの直前 300 字 → 直後 200 字
        before = clean(page[max(0, m.start() - 1500):m.start()])[-120:]
        after = clean(page[m.end():m.end() + 1500])[:120]
        inner_raw = clean(page[m.start():m.end()])
        when = (find_date(inner_raw) or find_date(url) or last_date(before) or find_date(after))
        title = DATE_PATTERNS[1].sub("", DATE_PATTERNS[0].sub("", title)).strip()
        items.append({"title": title, "url": url, "date": when})
    return items


def collect(c: dict) -> dict:
    year = str(dt.datetime.now(JST).year)
    c = {k: (v.replace("{year}", year) if isinstance(v, str) else v) for k, v in c.items()}  # 年ごとの一覧ページ
    out = {"name": c["name"], "url": c["url"], "items": [], "error": None, "via": None}
    if c.get("search"):
        out["error"] = f"自動では取らない（{c['search']}）"
        out["via"] = "search"
        return out
    try:
        if c.get("rss"):
            if not allowed(c["rss"]):
                raise RuntimeError("robots.txt で禁止")
            out["items"], out["via"] = parse_feed(fetch(c["rss"])), "rss"
            return out
        if not allowed(c["url"]):
            raise RuntimeError("robots.txt で禁止")
        page = fetch(c["url"])
        for tag in RSS_LINK_RE.findall(page):
            h = HREF_RE.search(tag)
            if not h:
                continue
            feed = urllib.parse.urljoin(c["url"], html.unescape(h.group(1)))
            try:
                if allowed(feed):
                    items = parse_feed(fetch(feed))
                    if any(i["date"] for i in items):
                        out["items"], out["via"] = items, "rss"
                        return out
            except Exception:  # noqa: BLE001  フィードが壊れていれば HTML に戻る
                pass
        out["items"], out["via"] = parse_html(page, c["url"]), "html"
    except Exception as e:  # noqa: BLE001
        out["error"] = f"{type(e).__name__}: {e}"[:120]
    return out


def relevant(title: str) -> bool:
    t = FALSE_TAI.sub("", title)
    return any(k.lower() in t.lower() for k in KEYWORDS)


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("--days", type=int, default=3)
    ap.add_argument("--all", action="store_true")
    ap.add_argument("--check", action="store_true")
    ap.add_argument("--json", action="store_true")
    args = ap.parse_args()

    companies = json.loads((ROOT / "config" / "japan-watchlist.json").read_text(encoding="utf-8"))["companies"]
    with cf.ThreadPoolExecutor(max_workers=12) as ex:
        results = list(ex.map(collect, companies))

    today = dt.datetime.now(JST).date()
    since = today - dt.timedelta(days=args.days)

    if args.check:
        bad = 0
        for r in results:
            dated = [i for i in r["items"] if i["date"]]
            newest = max((i["date"] for i in dated), default=None)
            ok = not r["error"] and dated and newest and newest >= today - dt.timedelta(days=60)
            bad += not ok
            status = "OK " if ok else "NG "
            detail = r["error"] or f'{r["via"]} {len(r["items"])}件（日付あり {len(dated)}件、最新 {newest}）'
            print(f"{status}{r['name']}: {detail}  {r['url']}")
        print(f"\n取れた {len(results) - bad}社 / 取れない {bad}社（取れない社は url を直すか、rss を足す）")
        return

    cands, failed = [], []
    for r in results:
        if r["error"]:
            failed.append({"name": r["name"], "url": r["url"], "error": r["error"]})
            continue
        for i in r["items"]:
            if not i["date"] or i["date"] < since:
                continue
            if not args.all and not relevant(i["title"]):
                continue
            cands.append({"company": r["name"], "date": i["date"].isoformat(), "title": i["title"], "url": i["url"]})
    cands.sort(key=lambda x: x["date"], reverse=True)

    if args.json:
        print(json.dumps({"since": since.isoformat(), "candidates": cands, "failed": failed}, ensure_ascii=False, indent=1))
        return
    manual = {c["name"] for c in companies if c.get("search")}
    broken = [f for f in failed if f["name"] not in manual]
    summary = (f"巡回の結果：{len(companies)}社のうち {len(companies) - len(failed)}社の一覧を取れた、"
               f"候補 {len(cands)}件、今回だけ取れなかった社 {len(broken)}社、もともと検索で確かめる社 {len(manual)}社")
    print(f"== 大企業の自社発表（{since} 以降）== {summary}")
    for c in cands:
        print(f"{c['date']} | {c['company']} | {c['title']} | {c['url']}")
    if not cands:
        print("候補なし")
    if broken:
        print("\n今回だけ取れなかった社（これも WebSearch で確かめる）:")
        for f in broken:
            print(f"- {f['name']}: {f['error']}  {f['url']}")
    names = sorted(manual)
    print("\nもともと検索で確かめる社（巡回の失敗ではない。1行を1回の WebSearch にまとめてよい）:")
    for i in range(0, len(names), 3):
        print("- " + "、".join(names[i:i + 3]))
    print(f"\n{summary}")


if __name__ == "__main__":
    sys.exit(main())
