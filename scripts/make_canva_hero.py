#!/usr/bin/env python3
"""Canva で作った絵を、記事のアイキャッチにする（手順は docs/canva.md）。

使い方:
  python3 scripts/make_canva_hero.py --status
      今日（JST）の公開分で Canva の絵を使った本数と、残りの枠を出す
  python3 scripts/make_canva_hero.py articles/YYYY-MM-DD/<slug>.json "<Canva の書き出しURL>"
      絵を取り込み、左上に「国｜分野」のラベルを重ねて images/canva/<slug>.jpg に保存し、heroImage を差し替える

- 1200x630 の絵だけを受け付ける（台紙の大きさ）。取り込めなければ記事は変えない（いまのイラストのまま出る）。
- 1日の上限は LIMIT 本。Canva の AI の利用枠を使い切らないため。
"""
import io, json, re, sys, urllib.parse, urllib.request
from datetime import datetime, timedelta, timezone
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "images" / "canva"
RAW = "https://raw.githubusercontent.com/yuiichirosasaki-afk/aseankeizai-content/main/images/canva/"
HOST = "export-download.canva.com"
SIZE = (1200, 630)
LIMIT = 10
NAVY, RED = "#1F3A5F", "#C8102E"


def used(day):
    n = 0
    for f in (ROOT / "articles" / day).glob("*.json"):
        try:
            n += "/images/canva/" in (json.loads(f.read_text(encoding="utf-8")).get("heroImage") or "")
        except Exception:
            pass
    return n


def load(src):
    if re.match(r"https?://", src):
        if urllib.parse.urlparse(src).hostname != HOST:
            sys.exit(f"NG: Canva の書き出しURL（{HOST}）だけを受け付ける")
        with urllib.request.urlopen(src, timeout=60) as r:
            data = r.read(20_000_000)
    else:
        data = Path(src).read_bytes()
    im = Image.open(io.BytesIO(data))
    im.load()
    return im.convert("RGB")


def label(im, text):
    """illust/lib.js の label() と同じ見た目"""
    d = ImageDraw.Draw(im)
    w = round(len(text) * 24.5 + 44)
    d.rectangle([40, 40, 40 + w - 1, 87], fill=NAVY)
    d.rectangle([40, 40, 47, 87], fill=RED)
    font = ImageFont.truetype(str(ROOT / "assets" / "fonts" / "NotoSansJP-Bold.ttf"), 24)
    d.text((64, 73), text, font=font, fill="#FFFFFF", anchor="ls")


def main():
    args = sys.argv[1:]
    today = datetime.now(timezone(timedelta(hours=9))).strftime("%Y-%m-%d")
    if args == ["--status"]:
        n = used(today)
        print(f"{today}: Canva の絵 {n}本 / 上限 {LIMIT}本（残り {max(0, LIMIT - n)}本）")
        return
    if len(args) != 2:
        sys.exit(__doc__)
    path = Path(args[0]).resolve()
    a = json.loads(path.read_text(encoding="utf-8"))
    out = OUT / f"{a['slug']}.jpg"
    if not out.exists() and used(path.parent.name) >= LIMIT:
        sys.exit(f"NG: {path.parent.name} は上限の {LIMIT}本に達している。いまのイラストのまま出す")
    im = load(args[1])
    if im.size != SIZE:
        sys.exit(f"NG: 大きさが {im.size}。台紙から 1200x630 で書き出す")
    label(im, f"{a['country']}｜{a['category']}")
    OUT.mkdir(parents=True, exist_ok=True)
    im.save(out, "JPEG", quality=86, optimize=True, progressive=True)
    a["heroImage"] = RAW + out.name
    path.write_text(json.dumps(a, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(f"OK: images/canva/{out.name}（{out.stat().st_size // 1024}KB）")


main()
