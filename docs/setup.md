# 端末の準備と運用（Claude Code 版）

## 1. 端末に入れるもの（macOS）

```bash
/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"
brew install node librsvg gh python@3.12
python3.12 -m pip install --user Pillow requests
gh auth login   # GitHub.com → HTTPS → ブラウザで認証。git の push もこれで通る
gh auth setup-git
```

- `rsvg-convert`（librsvg）は `make_illust.js` が SVG を PNG にするのに使う。
- `Pillow` は `make_images.py` が図版を作るのに使う。
- Chrome と Claude in Chrome 拡張を入れ、Claude デスクトップアプリと接続しておく。
- 実行時刻にスリープしないよう、システム設定 → バッテリー（電源アダプタ）で「ディスプレイがオフのときに自動でスリープさせない」をオンにする。

## 2. 定期起動（方式 A：Claude デスクトップアプリの定期タスク）

1日9回（JST 07:05, 09:05, 11:05, 13:05, 15:05, 17:05, 19:05, 21:05, 23:05）。並行稼働の間は、クラウドの定期タスク（方式 C、
おおむね偶数時台）と1時間ずらす。展示会カレンダーは毎月10日 10:30。アプリが開いていて、パソコンが起きている間だけ動く。
閉じていた間の回は次に開いたときに1回だけ走る（記事は preflight の本数で決まるので重複しない）。

## 3. 止め方

| 場面 | 手順 |
|---|---|
| 今後の記事をすべて下書きにする | GitHub の Variables で `IMPORT_MODE` を `draft` |
| 記事1本を取り下げる | `articles/` から JSON を削除し、`build_feed.py`、push。WordPress 側は管理画面で下書きに戻す |
| Claude Code 側を止める | デスクトップアプリの定期タスクをオフ（クラウドの定期タスクを残しているならそちらも） |

## 4. 切り戻し

パソコンの停止・スリープ・ログイン切れで2回続けて実行されなかった（`runs/` に記録が無い）ら、クラウドの定期タスクを有効に戻す。
