#!/usr/bin/env python3
"""記事JSONを公開ルールに照らして検査する。

使い方: python3 scripts/validate.py articles/2026-11-18 [ほかのディレクトリやファイル]
ファイルごとに OK か問題の一覧を出す。1つでも問題があれば終了コード1。
警告（「（警告: …）」）は終了コードを変えない。実行ログに残し、fact-checker が通すか直すかを決める。

2026-12 に足した検査（仕様書 6.3）
- 出典の日付：news は、少なくとも1件が publishAt の48時間以内。すべてが3日より前なら NG。
- 相場記事：同じ国で直近7日に相場の記事があれば警告（週1本まで）。
- scripts/lint_numbers.py：円換算の検算、見出しなどの数字と本文の突き合わせ。
- scripts/lint_illust.js：場面ファイルがある記事のイラスト検査（旗竿・端の切れ・重なり・浮き）。

分量は日本語なので単語では数えられない。すべて「タグを除いた文字数」で数える。
"""
import difflib, html, json, re, shutil, subprocess, sys
from datetime import datetime, timedelta, timezone
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(Path(__file__).resolve().parent))
import lint_numbers  # noqa: E402
TAX = json.loads((ROOT / "taxonomy.json").read_text(encoding="utf-8"))
COUNTRIES = {c["name"] for c in TAX["countries"]}
CATEGORIES = {c["name"] for c in TAX["categories"]}
TYPES = {"news", "analysis", "explainer"}
REQUIRED = ["slug", "title", "country", "category", "articleType", "lead",
            "summaryHtml", "bodyHtml", "sources", "seoTitle", "seoDescription",
            "publishAt", "language"]
ALLOWED_TAGS = {"p", "ul", "ol", "li", "h3", "strong", "em", "a"}
JST = timezone(timedelta(hours=9))

LEFTOVERS = ("insufficient", "todo", "tbd", "lorem")
CURRENCIES = ("ルピア", "ドン", "バーツ", "ペソ", "リンギット", "ドル")
MONEY = re.compile(r"[0-9０-９][0-9０-９,.，．兆億万千百]*\s*(?:" + "|".join(CURRENCIES) + ")")
BUDDHIST = re.compile(r"(?<![0-9])25[0-9]{2}(?![0-9])")
EMPTY_H3 = re.compile(r"<h3[^>]*>\s*</h3>", re.I)
# 相場の記事（為替・株価・指数）。見出しで判定する
MARKET = re.compile(r"為替|相場|株価|株式市場|株価指数|総合指数|最安値|最高値|ルピア安|ルピア高|バーツ安|バーツ高|ペソ安|ペソ高|"
                    r"リンギ安|リンギ高|ドン安|ドン高|Sドル安|Sドル高|ジャカルタ総合|JCI|IHSG|SET指数|PSEi|KLCI|STI|VN指数|VN-Index")


def text(h):
    """タグを除いた素の文。"""
    return html.unescape(re.sub(r"<[^>]+>", " ", h or "")).strip()


def chars(h):
    """タグと空白を除いた文字数。"""
    return len(re.sub(r"\s+", "", text(h)))


def known_articles(exclude):
    """ほかの記事の (slug, title, publishAt)。"""
    out = []
    for p in (ROOT / "articles").glob("*/*.json"):
        if p.resolve() == exclude.resolve():
            continue
        try:
            a = json.loads(p.read_text(encoding="utf-8"))
            t = datetime.fromisoformat(a["publishAt"])
        except Exception:
            continue
        out.append((p.stem, a.get("title", ""), t, a.get("country", "")))
    return out


def check(path):
    errs, _ = check_all(path)
    return errs


def check_sources_fresh(a):
    """news は出典の少なくとも1件が publishAt の48時間以内。すべて3日より前なら NG。"""
    if a.get("articleType") != "news":
        return []
    try:
        pub = datetime.fromisoformat(a["publishAt"]).astimezone(JST)
    except Exception:
        return []
    dates = []
    for s in a.get("sources") or []:
        try:
            dates.append(datetime.fromisoformat(str(s.get("date", ""))[:10]).date())
        except ValueError:
            pass
    if not dates:
        return ["出典の date が読めない（YYYY-MM-DD）"]
    newest = max(dates)
    if newest < (pub - timedelta(days=3)).date():
        return [f"出典がすべて古い（最新 {newest}、公開 {pub.date()}）。古い記事を新着と取り違えていないか"]
    if newest < (pub - timedelta(hours=48)).date():
        return [f"news なのに48時間以内の出典が無い（最新 {newest}、公開 {pub.date()}）"]
    if newest > pub.date() + timedelta(days=1):
        return [f"出典の日付が公開日より先（{newest}）"]
    return []


def check_market(a, others):
    """相場の記事は国ごとに週1本まで（警告）。"""
    if not MARKET.search(a.get("title", "")):
        return []
    try:
        mine = datetime.fromisoformat(a["publishAt"])
    except Exception:
        return []
    for slug, title, t, country in others:
        if country == a.get("country") and MARKET.search(title or "") and timedelta(0) <= mine - t <= timedelta(days=7):
            return [f"相場の記事が直近7日に同じ国である（{slug}）。節目・政策対応が無ければ書かない"]
    return []


def check_illust(path, a):
    """場面ファイルがあれば lint_illust.js で検査する。(errors, warnings)。"""
    scene = ROOT / "illust" / "scenes" / f"{a.get('slug', path.stem)}.js"
    if not scene.exists():
        return [], []
    node = shutil.which("node")
    if not node:
        return ["node が無いので lint_illust.js を実行できない（イラストを検査できない）"], []
    try:
        r = subprocess.run([node, str(ROOT / "scripts" / "lint_illust.js"), "--json", str(path)],
                           capture_output=True, text=True, timeout=60)
        res = json.loads(r.stdout or "[]")
    except Exception as e:
        return [f"lint_illust.js を実行できない: {e}"], []
    errs, warns = [], []
    for item in res:
        errs += [f"イラスト: {m}" for m in item.get("errors", [])]
        warns += [f"イラスト: {m}" for m in item.get("warnings", [])]
    return errs, warns


def check_all(path):
    """(errors, warnings)。"""
    errs = check_rules(path)
    warns = []
    try:
        a = json.loads(path.read_text(encoding="utf-8"))
    except Exception:
        return errs, warns
    if not isinstance(a, dict) or not a.get("publishAt"):
        return errs, warns
    others = known_articles(path)
    errs += check_sources_fresh(a)
    warns += check_market(a, others)
    e, w = lint_numbers.check(a)
    errs += e
    warns += w
    e, w = check_illust(path, a)
    errs += e
    warns += w
    return errs, warns


def check_rules(path):
    errs = []
    try:
        a = json.loads(path.read_text(encoding="utf-8"))
    except Exception as e:
        return [f"JSONとして読めない: {e}"]

    for k in REQUIRED:
        if not a.get(k):
            errs.append(f"{k} がない")
    if errs:
        return errs

    # slug
    if a["slug"] != path.stem:
        errs.append("slug がファイル名と違う")
    if not re.fullmatch(r"[a-z0-9]+(-[a-z0-9]+)*", a["slug"]) or len(a["slug"]) > 80:
        errs.append("slug の形式")

    others = known_articles(path)
    if a["slug"] in {o[0] for o in others}:
        errs.append("slug が既にある")

    # 分類
    if a["country"] not in COUNTRIES:
        errs.append(f"country {a['country']!r} が taxonomy.json にない")
    if a["category"] not in CATEGORIES:
        errs.append(f"category {a['category']!r} が taxonomy.json にない")
    if a["articleType"] not in TYPES:
        errs.append(f"articleType {a['articleType']!r}")
    if a["language"] != "ja":
        errs.append("language は ja")

    # 文字数
    if not (25 <= len(a["title"]) <= 50):
        errs.append(f"title {len(a['title'])}字（25〜50字）")
    if not (100 <= len(a["lead"]) <= 200):
        errs.append(f"lead {len(a['lead'])}字（100〜200字）")
    if len(a["seoTitle"]) > 32:
        errs.append(f"seoTitle {len(a['seoTitle'])}字 > 32")
    if len(a["seoDescription"]) > 120:
        errs.append(f"seoDescription {len(a['seoDescription'])}字 > 120")
    if "<" in a["lead"] or "&" in a["lead"]:
        errs.append("lead はタグなしの素の文")

    # 公開時刻
    try:
        dt = datetime.fromisoformat(a["publishAt"])
        if dt.utcoffset() is None or dt.utcoffset().total_seconds() != 9 * 3600:
            errs.append("publishAt は +09:00")
    except Exception:
        errs.append("publishAt が ISO 形式でない")

    # 出典
    src = a["sources"]
    if not isinstance(src, list) or len(src) < 2:
        errs.append("出典は2件以上")
        src = src if isinstance(src, list) else []
    for s in src:
        for k in ("name", "title", "url", "date"):
            if not s.get(k):
                errs.append(f"出典に {k} がない")
        if s.get("url") and not s["url"].startswith("http"):
            errs.append("出典の url")

    body = " ".join(a.get(k, "") for k in ("summaryHtml", "bodyHtml"))
    plain = text(body)
    whole = plain + " " + a["title"] + " " + a["lead"]

    # 許可タグとインライン style
    for tag in re.findall(r"<\s*/?\s*([a-zA-Z0-9]+)", body):
        if tag.lower() not in ALLOWED_TAGS:
            errs.append(f"<{tag}> は使えない")
            break
    if "style=" in body:
        errs.append("インライン style は使えない")
    if re.search(r"<h[12]\b", body, re.I):
        errs.append("<h1> <h2> は使えない")

    # 解説の分量
    if chars(a["bodyHtml"]) < 600:
        errs.append(f"bodyHtml {chars(a['bodyHtml'])}字（600字以上）")
    if len(re.findall(r"<h3\b", a["bodyHtml"], re.I)) < 2:
        errs.append("bodyHtml に <h3> が2つ以上必要")
    if chars(a["bodyHtml"]) <= chars(a["summaryHtml"]):
        errs.append("bodyHtml が summaryHtml より短い")

    # 引用
    quotes = re.findall(r"「([^」]+)」", plain)
    for q in quotes:
        if len(q) >= 50:
            errs.append(f"引用が長い（{len(q)}字、50字未満）")
    en_quotes = re.findall(r"[\"“]([^\"”]{3,})[\"”]", plain)
    for q in en_quotes:
        if len(q.split()) >= 15:
            errs.append(f"英語の引用が長い（{len(q.split())}語、15語未満）")
    if len(quotes) + len(en_quotes) > len(src):
        errs.append(f"引用{len(quotes) + len(en_quotes)}か所に対し出典{len(src)}件")

    # 仏暦
    for y in BUDDHIST.findall(whole):
        errs.append(f"仏暦の年が残っている（{y} → 西暦{int(y) - 543}）")
        break

    # 円換算
    m = MONEY.search(whole)
    if m and "円" not in whole:
        errs.append(f"外貨（{m.group(0)}）に円換算がない")

    # 作業の残り
    low = whole.lower()
    for w in LEFTOVERS:
        if w in low:
            errs.append(f"作業用の言葉が残っている（{w}）")
            break
    if EMPTY_H3.search(body):
        errs.append("中身のない <h3> がある")

    # 重複（直近30日のタイトルと照合）
    try:
        mine = datetime.fromisoformat(a["publishAt"])
    except Exception:
        mine = datetime.now(JST)
    for _, title, t, _c in others:
        if not title or abs((mine - t).days) > 30:
            continue
        r = difflib.SequenceMatcher(None, a["title"], title).ratio()
        if r >= 0.8:
            errs.append(f"直近30日の記事とタイトルがほぼ同じ（一致率{r:.2f}）: {title}")
            break

    return errs


def main():
    files = []
    for arg in sys.argv[1:] or ["articles"]:
        p = Path(arg)
        files += sorted(p.rglob("*.json")) if p.is_dir() else [p]
    bad = 0
    for f in files:
        e, w = check_all(f)
        line = "OK" if not e else "; ".join(e)
        if w:
            line += "（警告: " + "; ".join(w) + "）"
        print(f"{f}: {line}")
        bad += bool(e)
    sys.exit(1 if bad else 0)


if __name__ == "__main__":
    main()
