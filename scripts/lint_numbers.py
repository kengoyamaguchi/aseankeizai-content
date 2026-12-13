#!/usr/bin/env python3
"""記事の数字を検査する（過去の事故をコードで止める）。

使い方: python3 scripts/lint_numbers.py articles/2026-12-13 [ほかのディレクトリやファイル]
validate.py からも呼ばれる（check() を import）。

検査すること
1. 円換算の検算（NG）：本文などの「金額＋通貨（約○○円）」を config/rates.json のレートで計算し直し、
   誤差が5％を超えたら NG。億・兆の桁の取り違え（例：910億バーツ→約430億円）もここで止まる。
2. 数字の突き合わせ（NG）：見出し・リード・dataFigure・seoTitle・チャートの数字が、
   本文（summaryHtml・bodyHtml）に同じ値で出てくるか。billion を「億」と取り違えた
   見出し（4.24 billion → 4.24億ドル。本文は42.4億ドル）はここで止まる。
3. 英語の単位の残り（NG）：billion・million・trillion が日本語の文に残っていないか。
4. レートの古さ（警告）：config/rates.json の日付が14日より古い。

数の読み方：「1,235億」「4兆7,800億」「12.5万」「104億2,400万」「約31.0兆」を1つの値として読む。
"""
import html, json, re, sys
from datetime import date, datetime, timedelta, timezone
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
RATES_PATH = ROOT / "config" / "rates.json"
JST = timezone(timedelta(hours=9))
TOLERANCE = 0.05
STALE_DAYS = 14

# 通貨の表記 → コード。長い表記を先に照合する（「シンガポールドル」を「ドル」より先に）。
CURRENCY_WORDS = [
    ("シンガポールドル", "SGD"), ("シンガポール・ドル", "SGD"), ("Sドル", "SGD"), ("S ドル", "SGD"),
    ("香港ドル", "HKD"), ("豪ドル", "AUD"), ("オーストラリアドル", "AUD"), ("台湾ドル", "TWD"),
    ("米ドル", "USD"), ("ドル", "USD?"),
    ("ルピア", "IDR"), ("ドン", "VND"), ("バーツ", "THB"), ("ペソ", "PHP"),
    ("リンギット", "MYR"), ("リンギ", "MYR"), ("ユーロ", "EUR"), ("人民元", "CNY"),
    ("ウォン", "KRW"), ("ポンド", "GBP"), ("ルピー", "INR"),
]
CUR_RE = "|".join(re.escape(w) for w, _ in CURRENCY_WORDS)
CUR_CODE = dict(CURRENCY_WORDS)

# 数（単位つき）。例 1,235億 / 4兆7,800億 / 12.5万 / 104億2,400万
D = r"[0-9][0-9,]*(?:\.[0-9]+)?"
NUM = rf"{D}(?:\s*[兆億万](?:\s*{D}\s*[兆億万]?)*)?"
UNIT = {"兆": 10**12, "億": 10**8, "万": 10**4}

PAIR_RE = re.compile(
    rf"(?P<amt>{NUM})\s*(?P<cur>{CUR_RE})\s*[（(]\s*約\s*(?P<yen>{NUM})\s*円"
)
NUM_RE = re.compile(rf"(?<![0-9.,]){NUM}")
ENGLISH_UNIT = re.compile(r"\b(billion|million|trillion)\b|[0-9]\s*(bn|mn)\b", re.I)
YEN_PAREN = re.compile(rf"[（(]\s*約\s*{NUM}\s*円[^）)]*[）)]")
SUFFIX = {"K": 1e3, "M": 1e6, "MN": 1e6, "B": 1e9, "BN": 1e9}
FW = str.maketrans("０１２３４５６７８９．，％", "0123456789.,%")


def plain(h):
    """タグを除き、全角数字を半角にした素の文。"""
    t = html.unescape(re.sub(r"<[^>]+>", " ", h or ""))
    return t.translate(FW)


def parse_num(s):
    """「4兆7,800億」→ 4.78e12。単位のない数はそのまま。読めなければ None。"""
    s = s.replace(",", "").replace(" ", "")
    total, cur, seen_unit = 0.0, None, False
    for m in re.finditer(r"([0-9]+(?:\.[0-9]+)?)([兆億万]?)", s):
        v, u = float(m.group(1)), m.group(2)
        if u:
            total += v * UNIT[u]
            seen_unit = True
        else:
            cur = v
    if cur is not None:
        total += cur
    return total if (seen_unit or cur is not None) else None


def load_rates():
    try:
        r = json.loads(RATES_PATH.read_text(encoding="utf-8"))
        return r
    except Exception:
        return None


def alltext(a):
    """円換算を探す対象（見出し・リード・要点・本文・SEO）。"""
    parts = [a.get("title", ""), a.get("lead", ""), a.get("summaryHtml", ""),
             a.get("bodyHtml", ""), a.get("seoTitle", ""), a.get("seoDescription", ""),
             a.get("dataFigure", ""), a.get("dataLabel", "")]
    return plain(" ".join(parts))


def pairs(text):
    """(通貨コード, 金額, 円, 元の文字列) の一覧。"""
    out = []
    for m in PAIR_RE.finditer(text):
        amt, yen = parse_num(m.group("amt")), parse_num(m.group("yen"))
        if not amt or not yen:
            continue
        out.append((CUR_CODE[m.group("cur")], amt, yen, m.group(0)))
    return out


def fmt_jp(v):
    for u, n in (("兆", 10**12), ("億", 10**8), ("万", 10**4)):
        if v >= n:
            return f"{v / n:,.4g}{u}"
    return f"{v:,.4g}"


def check_yen(a, rates):
    errs = []
    if not rates:
        return ["config/rates.json が読めない（円換算を検算できない）"]
    table = rates.get("rates", {})
    country = a.get("country", "")
    for code, amt, yen, src in pairs(alltext(a)):
        cands = [code]
        if code == "USD?":  # 「ドル」だけの表記。シンガポールの記事ではSドルの意味のことがある
            cands = ["USD", "SGD"] if country == "シンガポール" else ["USD"]
        best = None
        for c in cands:
            r = table.get(c)
            if not r:
                continue
            ratio = yen / (amt * r)
            if best is None or abs(ratio - 1) < abs(best[1] - 1):
                best = (c, ratio, amt * r)
        if best is None:
            # レートの無い通貨は検算しない（ユーロ・人民元などは rates.json に足す）
            continue
        c, ratio, expect = best
        if abs(ratio - 1) > TOLERANCE:
            hint = ""
            for k in (10, 100, 1000, 10000):
                if abs(ratio * k - 1) < 0.15 or abs(ratio / k - 1) < 0.15:
                    hint = f"。桁が{k}倍ずれている"
                    break
            errs.append(f"円換算が合わない「{src}」→ {c} {rates['rates'][c]} 円で約{fmt_jp(expect)}円"
                        f"（ずれ {ratio - 1:+.0%}{hint}）")
    return errs


def values(text):
    """文中の数の値の集合。単位つきは単位込みの値と、数字だけの値の両方を入れる。"""
    vals = set()
    for m in NUM_RE.finditer(text):
        s = m.group(0)
        v = parse_num(s)
        if v is None:
            continue
        vals.add(round(v, 6))
        for d in re.findall(D, s):
            try:
                vals.add(round(float(d.replace(",", "")), 6))
            except ValueError:
                pass
    return vals


def headline_numbers(text):
    """見出しなどの数（単位つき）を (元の文字列, 値) で返す。1桁の数や年月日は除く。"""
    out = []
    for m in NUM_RE.finditer(text):
        s = m.group(0).strip()
        v = parse_num(s)
        if v is None:
            continue
        nxt = text[m.end():m.end() + 1]
        if nxt in ("年", "月", "日", "時", "分", "期", "位", "回", "件", "社", "か", "ヵ", "カ") and not re.search("[兆億万]", s):
            continue  # 日付・順位・回数は本文の言い回しが変わりやすいので見ない
        if v < 10 and not re.search(r"[.兆億万]", s) and nxt != "%":
            continue
        out.append((s, round(v, 6), precision(s)))
    return out


def precision(s):
    """表記の丸めの幅。「2.9兆」→0.1兆、「1,300」→100、「53」→1。"""
    s = s.replace(",", "").replace(" ", "")
    m = list(re.finditer(r"([0-9]+(?:\.([0-9]+))?)([兆億万]?)", s))
    if not m:
        return 0
    last = m[-1]
    unit = UNIT.get(last.group(3), 1)
    if len(m) > 1 and not last.group(3):
        unit = 1
    dec = last.group(2)
    if dec:
        return unit * 10 ** (-len(dec))
    digits = last.group(1)
    tz = len(digits) - len(digits.rstrip("0")) if digits.strip("0") else 0
    return unit * 10 ** min(tz, 3)


def suffixed(disp):
    """「RM102.7M」「$17.86M」「US$4.2B」→ 値。無ければ None。"""
    m = re.search(r"([0-9][0-9,]*(?:\.[0-9]+)?)\s*(BN|MN|K|M|B)\b", disp.upper())
    if not m:
        return None
    return round(float(m.group(1).replace(",", "")) * SUFFIX[m.group(2)], 6), precision(m.group(1)) * SUFFIX[m.group(2)]


def check_consistency(a):
    errs = []
    body = plain(a.get("summaryHtml", "") + " " + a.get("bodyHtml", ""))
    bodyvals = values(body)

    def near(v, prec=0):
        tol = max(abs(v) * 0.001, prec / 2 + 1e-9, 1e-6)
        return any(abs(v - b) <= tol for b in bodyvals)

    fields = [("title", "見出し"), ("lead", "リード"), ("dataFigure", "dataFigure"), ("seoTitle", "seoTitle")]
    for key, name in fields:
        for s, v, prec in headline_numbers(YEN_PAREN.sub(" ", plain(a.get(key, "")))):
            if not near(v, prec):
                errs.append(f"{name}の数字「{s}」が本文に無い（billion＝10億、million＝100万の換算を確かめる）")
    chart = a.get("chart") or {}
    for b in chart.get("bars", []) if isinstance(chart, dict) else []:
        v = b.get("value")
        disp = plain(str(b.get("display", "")))
        dv = [(x, p) for _, x, p in headline_numbers(disp)]
        sx = suffixed(disp)
        if sx:
            dv.append(sx)
        ok = any(near(x, p) for x, p in dv) or (isinstance(v, (int, float)) and near(round(float(v), 6)))
        if not ok:
            errs.append(f"チャートの数字「{b.get('label', '')} {disp}」が本文に無い")
    return errs


def check_english_units(a):
    t = alltext(a)
    m = ENGLISH_UNIT.search(t)
    # 出典名・英語の引用（"..."）の中は許す
    if m:
        quoted = re.findall(r"[\"“][^\"”]*[\"”]", t)
        if not any(m.group(0) in q for q in quoted):
            return [f"英語の単位「{m.group(0)}」が残っている（billion＝10億、million＝100万に直す）"]
    return []


def check(a, rates=None):
    """(errors, warnings) を返す。"""
    if rates is None:
        rates = load_rates()
    errs = check_yen(a, rates) + check_consistency(a) + check_english_units(a)
    warns = []
    if rates and rates.get("date"):
        try:
            d = date.fromisoformat(rates["date"])
            if (datetime.now(JST).date() - d).days > STALE_DAYS:
                warns.append(f"config/rates.json が古い（{rates['date']}）。/daily-run の手順で更新する")
        except ValueError:
            warns.append("config/rates.json の date が読めない")
    return errs, warns


def main():
    rates = load_rates()
    files = []
    for arg in sys.argv[1:] or ["articles"]:
        p = Path(arg)
        files += sorted(p.rglob("*.json")) if p.is_dir() else [p]
    bad = 0
    for f in files:
        try:
            a = json.loads(f.read_text(encoding="utf-8"))
        except Exception as e:
            print(f"{f}: JSONとして読めない: {e}")
            bad += 1
            continue
        e, w = check(a, rates)
        line = "OK" if not e else "; ".join(e)
        if w:
            line += "（警告: " + "; ".join(w) + "）"
        print(f"{f}: {line}")
        bad += bool(e)
    sys.exit(1 if bad else 0)


if __name__ == "__main__":
    main()
