#!/usr/bin/env python3
"""日本企業ニュース（japan-news/YYYY-MM-DD/<slug>.json）を公開ルールに照らして検査する。

使い方: python3 scripts/validate_japan_news.py japan-news/2026-12-21 [ほかのディレクトリやファイル]
ファイルごとに OK か問題の一覧を出す。1つでも問題があれば終了コード1。

このコーナーは「一次情報だけ・事実だけ・短く」。通常の記事（validate.py）とは別のルールで見る。
- 形式：schema/japan-news.schema.json の必須項目・選択肢・文字数
- 一次情報：出典はプレスリリース・適時開示・自社サイト・公式発表だけ（kind で申告）。報道機関のURLは NG
- 鮮度：出典の最新日付が publishAt の7日より前なら NG（検索への反映の遅れを見込んで7日）
- 論評：「とみられる」「注目される」などの推測・評価の言い回しは NG
- 数字：外貨の円換算の検算（lint_numbers.py と同じレート）、仏暦の年、英語の単位
- 重複：同じ出典URL・ほぼ同じ見出し（直近30日）・slug（articles/ を含む）
"""
import difflib, json, re, sys
from datetime import datetime, timedelta, timezone
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(Path(__file__).resolve().parent))
import lint_numbers  # noqa: E402

JST = timezone(timedelta(hours=9))
SCHEMA = json.loads((ROOT / "schema" / "japan-news.schema.json").read_text(encoding="utf-8"))
PROPS = SCHEMA["properties"]
REQUIRED = SCHEMA["required"]
CORNERS = set(PROPS["corner"]["enum"])
KINDS = set(PROPS["kind"]["enum"])
COUNTRIES = set(PROPS["countries"]["items"]["enum"])
SOURCE_KINDS = set(PROPS["sources"]["items"]["properties"]["kind"]["enum"])
FRESH_DAYS = 7

# 一次情報ではない（報道機関の）ドメイン。ここにある URL は出典にできない
NEWS_DOMAINS = (
    "nikkei.com", "nna.jp", "asahi.com", "yomiuri.co.jp", "mainichi.jp", "sankei.com", "jiji.com",
    "kyodonews", "nhk.or.jp", "itmedia.co.jp", "toyokeizai.net", "diamond.jp", "newspicks.com",
    "news.yahoo.co.jp", "reuters.com", "bloomberg", "dealstreetasia.com", "techinasia.com",
    "kontan.co.id", "bisnis.com", "katadata.co.id", "cnbcindonesia.com", "thejakartapost.com",
    "vnexpress.net", "tuoitre.vn", "vietnamplus.vn", "bangkokpost.com", "nationthailand.com",
    "prachachat.net", "bworldonline.com", "inquirer.net", "philstar.com", "theedgemarkets.com",
    "thestar.com.my", "nst.com.my", "businesstimes.com.sg", "straitstimes.com", "channelnewsasia.com",
    "aseankeizai.jp",
    # 報道・まとめサイト（手がかりにはしてよいが出典にはしない）
    "logi-today.com", "lnews.jp", "data-max.co.jp", "viet-jo.com", "japanir.jp", "kabutan.jp",
    "minkabu.jp", "nihon-ma.co.jp", "gamebusiness.jp", "monoist", "nikkan.co.jp", "dempa-digital.com",
    "afpbb.com", "excite.co.jp", "newswitch.jp", "jetro.go.jp/biznews",
)
# 解説・評価・予測の言い回し（このコーナーでは書かない）
OPINION = re.compile(r"とみられ|と見られ|注目され|注目を集め|期待され|見込まれ|狙いがある|狙いとみ|"
                     r"とされる|可能性がある|ねらい|追い風|弾み|拍車|画期的|大きな一歩|本格化しそう")
BUDDHIST = re.compile(r"(?<![0-9])25[0-9]{2}(?![0-9])")
LEFTOVERS = ("insufficient", "todo", "tbd", "lorem", "〇〇", "○○")
CURRENCIES = ("ルピア", "ドン", "バーツ", "ペソ", "リンギット", "ドル", "チャット", "リエル", "キープ")
MONEY = re.compile(r"[0-9０-９][0-9０-９,.，．兆億万千百]*\s*(?:" + "|".join(CURRENCIES) + ")")


def load(p):
    return json.loads(p.read_text(encoding="utf-8"))


def others(exclude):
    """ほかの日本企業ニュースの (slug, title, publishAt, 出典URLの集合)。"""
    out = []
    for p in (ROOT / "japan-news").glob("*/*.json"):
        if p.resolve() == exclude.resolve():
            continue
        try:
            a = load(p)
            t = datetime.fromisoformat(a["publishAt"])
        except Exception:
            continue
        out.append((p.stem, a.get("title", ""), t, {s.get("url", "") for s in a.get("sources") or []}))
    return out


def article_slugs():
    return {p.stem for p in (ROOT / "articles").glob("*/*.json")}


def check(path):
    errs = []
    try:
        a = load(path)
    except Exception as e:
        return [f"JSONとして読めない: {e}"]
    if not isinstance(a, dict):
        return ["JSON のオブジェクトでない"]

    for k in REQUIRED:
        if not a.get(k):
            errs.append(f"{k} がない")
    if errs:
        return errs
    unknown = set(a) - set(PROPS)
    if unknown:
        errs.append(f"知らない項目: {', '.join(sorted(unknown))}")

    # slug とフォルダ
    if a["slug"] != path.stem:
        errs.append("slug がファイル名と違う")
    if not re.fullmatch(PROPS["slug"]["pattern"].strip("^$"), a["slug"]) or len(a["slug"]) > 80:
        errs.append("slug の形式")
    if a["slug"] in article_slugs():
        errs.append("slug が articles/ の記事と重複")
    if a["language"] != "ja":
        errs.append("language は ja")

    # 選択肢
    if a["corner"] not in CORNERS:
        errs.append(f"corner {a['corner']!r}（{'・'.join(sorted(CORNERS))}）")
    if a["kind"] not in KINDS:
        errs.append(f"kind {a['kind']!r} が選択肢にない")
    cs = a["countries"]
    if not isinstance(cs, list) or not (1 <= len(cs) <= 4) or len(set(cs)) != len(cs):
        errs.append("countries は1〜4件、重複なし")
    else:
        for c in cs:
            if c not in COUNTRIES:
                errs.append(f"countries {c!r} が選択肢にない")
        if "東南アジア" in cs and len(cs) > 1:
            errs.append("「東南アジア」は国と並べない（国が分かるなら国だけ）")
    if a.get("prefecture") and not re.fullmatch(r".+[都道府県]", a["prefecture"]):
        errs.append("prefecture は「〇〇県」の形")
    if a.get("ticker") and not re.fullmatch(r"[0-9A-Z]{4}", a["ticker"]):
        errs.append("ticker は4桁の証券コード")
    if len(a["industry"]) > 12:
        errs.append("industry は12字以内")

    # 文字数
    if not (15 <= len(a["title"]) <= 50):
        errs.append(f"title {len(a['title'])}字（15〜50字）")
    body = a["body"]
    n = len(re.sub(r"\s+", "", body))
    if not (80 <= n <= 300):
        errs.append(f"body {n}字（80〜300字）")
    if re.search(r"[<>]", body + a["title"]):
        errs.append("title・body はタグなしの素の文")
    if a.get("amount") and len(a["amount"]) > 40:
        errs.append("amount は40字以内")

    # 日付
    try:
        pub = datetime.fromisoformat(a["publishAt"])
        if pub.utcoffset() is None or pub.utcoffset().total_seconds() != 9 * 3600:
            errs.append("publishAt は +09:00")
    except Exception:
        errs.append("publishAt が ISO 形式でない")
        pub = datetime.now(JST)
    try:
        ann = datetime.fromisoformat(a["announcedAt"]).date()
        if ann > pub.astimezone(JST).date():
            errs.append(f"announcedAt（{ann}）が公開日より先")
    except Exception:
        errs.append("announcedAt は YYYY-MM-DD")

    # 出典（一次情報だけ）
    src = a["sources"]
    if not isinstance(src, list) or not (1 <= len(src) <= 3):
        errs.append("出典は1〜3件")
        src = src if isinstance(src, list) else []
    dates = []
    for s in src:
        for k in ("name", "title", "url", "date", "kind"):
            if not s.get(k):
                errs.append(f"出典に {k} がない")
        url = s.get("url", "")
        if url and not re.match(r"https?://", url):
            errs.append("出典の url")
        if s.get("kind") and s["kind"] not in SOURCE_KINDS:
            errs.append(f"出典の kind {s['kind']!r}（{'・'.join(sorted(SOURCE_KINDS))}）")
        full = re.sub(r"^https?://", "", url).lower()
        host = full.split("/")[0]
        if any(d in (full if "/" in d else host) for d in NEWS_DOMAINS):
            errs.append(f"報道機関の URL は出典にできない（{host}）。一次情報を探す")
        try:
            dates.append(datetime.fromisoformat(str(s.get("date", ""))[:10]).date())
        except ValueError:
            errs.append("出典の date が読めない（YYYY-MM-DD）")
    if dates:
        newest = max(dates)
        if newest < (pub.astimezone(JST) - timedelta(days=FRESH_DAYS)).date():
            errs.append(f"出典が古い（最新 {newest}、公開 {pub.date()}）。{FRESH_DAYS}日以内の発表だけを載せる")
        if newest > pub.astimezone(JST).date() + timedelta(days=1):
            errs.append(f"出典の日付が公開日より先（{newest}）")

    whole = " ".join([a["title"], body, a.get("amount", ""), a.get("startAt", "")])

    # 論評・推測
    m = OPINION.search(whole)
    if m:
        errs.append(f"論評・推測の言い回し「{m.group(0)}」がある（発表の事実だけを書く）")

    # 引用
    quotes = re.findall(r"「([^」]+)」", body)
    long_q = [q for q in quotes if len(q) >= 50]
    if long_q:
        errs.append(f"引用が長い（{len(long_q[0])}字、50字未満）")

    # 仏暦・作業の残り
    for y in BUDDHIST.findall(whole):
        errs.append(f"仏暦の年が残っている（{y} → 西暦{int(y) - 543}）")
        break
    low = whole.lower()
    for w in LEFTOVERS:
        if w in low:
            errs.append(f"作業用の言葉・伏せ字が残っている（{w}）")
            break

    # 円換算（通常の記事と同じレートで検算）
    mm = MONEY.search(whole)
    if mm and "円" not in whole:
        errs.append(f"外貨（{mm.group(0)}）に円換算がない")
    country = cs[0] if isinstance(cs, list) and cs else ""
    pseudo = {"title": a["title"], "lead": "", "summaryHtml": "", "bodyHtml": body + " " + a.get("amount", ""),
              "country": country}
    errs += lint_numbers.check_yen(pseudo, lint_numbers.load_rates())
    errs += lint_numbers.check_english_units(pseudo)

    # 重複
    mine_urls = {s.get("url", "") for s in src}
    for slug, title, t, urls in others(path):
        if slug == a["slug"]:
            errs.append("slug が既にある")
        if mine_urls & urls:
            errs.append(f"同じ出典URLの件が既にある（{slug}）")
        if title and abs((pub - t).days) <= 30:
            r = difflib.SequenceMatcher(None, a["title"], title).ratio()
            if r >= 0.8:
                errs.append(f"直近30日の件と見出しがほぼ同じ（一致率{r:.2f}）: {title}")
    return errs


def main():
    files = []
    for arg in sys.argv[1:] or ["japan-news"]:
        p = Path(arg)
        files += sorted(p.rglob("*.json")) if p.is_dir() else [p]
    bad = 0
    for f in files:
        e = check(f)
        print(f"{f}: {'OK' if not e else '; '.join(dict.fromkeys(e))}")
        bad += bool(e)
    sys.exit(1 if bad else 0)


if __name__ == "__main__":
    main()
