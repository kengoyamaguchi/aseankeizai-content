# 東南アジア経済新聞 — 記事作成の手順書

このリポジトリは東南アジア経済新聞（https://aseankeizai.jp ）の記事と、サイトの実装（`site/`、Next.js）です。
`main` に push すると Vercel がサイトを作り直し、各記事は `publishAt` の時刻に公開されます。
WordPress への取り込み（`wp-import`）は2026年12月に止めました（`.github/workflows/` の2つは無効）。
`feed.json` は作り続けます（ほかの取り込み先が使うため）。

読者は東南アジアで仕事をする日本人ビジネスパーソン（駐在員、経営者、投資・進出の担当者）。文
体は日本の経済紙のように、である調で簡潔に。煽らない。

人の確認はありません。誰も承認せず、誰にも通知されません。品質と法的な安全は、以下のルールと
`validate.py` だけで守ります。

## 実行手順（1回ごと）

**Claude Code では `/daily-run`（`.claude/commands/daily-run.md`）が1回の実行の手順の正。** 調査は `researcher`、
保存前の照合は `fact-checker`（`.claude/agents/`）が受け持つ。クラウドの定期タスク（Chrome が無い）も同じ手順で動き、
取得できないサイトは飛ばして実行ログに残す。始める前に `docs/lessons.md`（日次点検からの注意）と `docs/sources.md`（読める出典の入口）を読む。

展示会カレンダー（国別・月別の展示会一覧、slug が `-trade-shows-` を含む記事）は、月1回の別の実行（`/monthly-exhibitions`、手順は `EXHIBITIONS.md`）が書く。日次の実行では書かない。1つの展示会で発表されたニュース（政府の発表、大型契約など）は通常の記事として書いてよい。

要約（詳しくは `/daily-run`）：

1. 準備：`git pull --rebase origin main`、`python3 scripts/run_lock.py acquire <A|B|C>`（ほかの実行中なら終了）。
2. 本数の確認：`python3 scripts/preflight.py` — 今日の国別本数、上限10本・下限5本、直近30日の記事、直近7日の偏りと相場の記事。全国が10本なら何も書かずに終了。
3. 対象国：**1日（JST）に1か国あたり5〜10本**（6か国で1日30〜60本）。1日9回動くので、1回では各国1〜2本を目安にする。
**5本に届いていない国を優先**し、10本ある国は書かない。同じ回で同じ国×分野を重ねない。ニュースの質が先で、出典を開いて確かめられた記事だけを書く。
ルールを満たすニュースが足りなければ、書ける本数だけでよい（枠を埋めるためにニュースを作らない）。1回の実行の本数に下限・上限は置かない。
4. 重複の確認：サイトの新着（https://aseankeizai.jp/feed/）の直近3日と、`articles/` の直近30日。
5. 調査：直近48時間のニュースを国ごとに並行して調べる（Claude Code では `researcher` を国ごとに並行）。
    **まず `docs/sources.md` を見て、「読める」の入口から当たる。「読めない」の入口は試さない**（403や有料転送で毎日時間を落としていたため）。
    下の「主な報道機関」には今は読めないものも混じっている。試した結果は、その回のうちに `docs/sources.md` に書き戻す。
    WebSearch（現地語・英語・日本語）と WebFetch で元の記事を必ず開いて読む。一次情報（政府、中央銀行、統計局、証券取引所、企業の発表）を優先し、信頼できる報道機関を少なくとも1つ併用する。日系企業に関わる話題は優先度を上げる。
    主な報道機関：インドネシア（Kontan、Bisnis.com、Katadata、CNBC Indonesia、The Jakarta Post）、ベトナム（VnExpress、Tuoi Tre、VietnamPlus）、タイ（Bangkok Post、The Nation、Prachachat）、フィリピン（BusinessWorld、Philippine Daily Inquirer、PhilStar）、マレーシア（The Edge、The Star、New Straits Times）、シンガポール（The Business Times、The Straits Times、CNA）、地域全体（Reuters、Nikkei Asia、DealStreetAsia）。
6. 取得できないサイトは下の「取得できないサイトの扱い」のとおり。**出典ページの日付が48時間より古いものは新着として使わない。**
7. 執筆：各記事を `articles/YYYY-MM-DD/<slug>.json`（日付は公開日、JST）に `schema/article.schema.json` のとおり保存する。調査の報告は鵜呑みにせず、数字・名前・日付を出典と照らし直す。
8. 図版とイラスト：`python3 scripts/make_images.py articles/YYYY-MM-DD` — 図版（`images/<slug>.png`）を作り `heroImage` を入れる。
次に記事ごとに `illust/scenes/<slug>.js` に場面を書き（書き方・部品・禁止事項は `illust/README.md`、見本は `illust/examples.js`）、`node scripts/make_illust.js articles/YYYY-MM-DD` を実行する。`images/illust/<slug>.png` ができ、`heroImage` がイラストに替わる。できた PNG を Read で開いて確かめる。実在の人物の顔・企業ロゴ・数字・文字は描かない。描けない記事は図版のままでよい。
その回でいちばん強い記事1本は、`docs/canva.md` の手順で Canva の絵に差し替える（1日10本まで。使えなければイラストのまま）。
9. 照合：書いた記事を出典と突き合わせる（Claude Code では執筆とは別の `fact-checker`）。見出し・リード・本文・`dataFigure`・`seoTitle`・チャートの数字の一致、円換算の再計算、billion と億の換算、名前と日付、名誉毀損・情報漏えい・投資助言。
10. 検査：`python3 scripts/validate.py articles/YYYY-MM-DD`（`lint_numbers.py` と `lint_illust.js` を含む）— この回の記事がすべて OK になるまで直す。直せない記事は削除する。警告は実行ログに残し、通すか直すかを決める。
11. 公開：`python3 scripts/build_feed.py` — `feed.json` を作り直す。`git pull --rebase origin main` のあと、`images/`・`illust/scenes/`・`runs/` を含めて `main` に commit・push。メッセージは `Articles YYYY-MM-DD HH:MM (n)`。メッセージ、Slack、メールは送らない。
12. 記録：`runs/YYYY-MM-DD.md` に追記する（下の「実行ログ」）。最後に `python3 scripts/run_lock.py release`。

## 日本企業ニュース（別のコーナー）

日本の企業・自治体の東南アジアに関わる動き（現地展開・インバウンド・外国人材）を、プレスリリース・自社サイト・公式発表だけから、事実だけの短信で載せるコーナー（サイトの `/japan-companies/`、ヘッダーのタブと右側の新着枠）。
1日1回の別の実行（`/japan-news`、手順は `.claude/commands/japan-news.md`）が `japan-news/YYYY-MM-DD/<slug>.json` に書き、`scripts/validate_japan_news.py` で検査する。形式は `schema/japan-news.schema.json`。日次の記事の実行では書かない。
通常の記事と違い、ほかのメディアの記事は出典にせず、解説・評価は書かない。

## X への投稿（別の仕組み）

記事の X への投稿は、サイト側（`site/app/api/x-post/route.ts`）が Vercel Schedules から1日3回（7:50・12:40・21:20 JST）
動いて出す。小説の投稿は `x-novel`（火・金 20:40）。**記事の実行（`/daily-run`）からは X に投稿しない。**
投稿の作り方と、前の作り（1日15本・見出し＋リンク）をやめた理由は `site/lib/x.ts` の冒頭に書いてある。

効き目の見方：X API の無料枠では投稿の表示回数を読めないため、記事リンクに付けた `utm_source=x` の着地を
サイト側で数えている。`POST /api/x-post/?dry=1`（`CRON_SECRET` が要る）が、投稿の下見といっしょに
直近7日に X から記事へ来た数（`clicks7d`）を返す。

**週に1回、これを見て直す。** クリックが付いた記事の国・分野・見出しの型を見て、`route.ts` の `score()` の
配点を変える。数が少ないうちは動かさない（数本の差で配点を変えると、かえって悪くなる）。

## 取得できないサイトの扱い

| 状況 | 対応 |
|---|---|
| WebFetch が拒否（Business Times、Straits Times、CNA、The Edge Singapore など） | Chrome 拡張で新しいタブを開いて読む。それでも読めなければ別の出典を探す。**定期実行はクラウドで動き Chrome が無い**ので、別の出典を探し、結果を `docs/sources.md` に書き戻す |
| robots で禁止（Nikkei Asia、Bloomberg など） | 利用規約の確認が済むまで Chrome でも読まない。一次情報と別の報道を使う |
| 一覧が JavaScript で描かれる（MAS、EDB、The Edge Malaysia の一覧） | Chrome で一覧を開いて見出しと URL を拾う |
| 取得層が古いコピーを返す（NST は2015年、Bangkok Post は2025年の一覧） | ページ内の日付を確認し、48時間以内でなければ捨てる |
| 有料記事・ログインが要る記事 | 読んでよいが、全文は書き写さない。直接引用は1出典1か所、日本語50字未満・原文15語未満。ログインはしない |
| どうしても読めない | その記事は書かない。実行ログに「読めなかった」と残す |

本文に日付が無く、サイトの日付表示だけが新しい記事は、古い記事の可能性がある（2026年12月13日、2011年ごろの Mapletree 系REIT上場の記事が「新着」として検索に出た）。

## 実行ログ

`runs/YYYY-MM-DD.md` に、実行ごとに `## 実行 HH:MM（方式 A|B|C）` の見出しで追記し、記事と同じ commit に入れる。
書くこと：開始時の国別本数、書いた記事（slug・国・分野・出典を開いた日時）、見送った候補と理由、読めなかったサイト（URL・失敗の種類・Chrome で開けたか）、
探した範囲（国ごとに見たサイトと検索語。ニュースが無かった国は「どこを探したか」まで）、照合の警告と判断、結果（書いた本数、push の有無、validate の結果）。
形は `.claude/commands/daily-run.md` の手順12。日次点検（`python3 scripts/audit_day.py`）がこの記録で空白の理由を追う。

## 記事の形式

- `articleType`：`news`（ニュース＋背景）、`analysis`（解説を厚く）、`explainer`（制度
や市場の解説）。標準は `news`。
- `country`：`taxonomy.json` の `countries` から1つ。**ASEAN 全体や複数国にまたがる話題は書かない**（サイトに ASEAN のカテゴリが無い）。1か国に絞れる話題だけを書く。
- `category`：`taxonomy.json` の `categories` から1つ。
- `title`：具体的で、数字か固有名詞を含む。25〜50字。疑問形だけの見出しや煽りは禁止。
- `lead`：2〜3文、100〜200字。何が起き、なぜ重要か。
- `summaryHtml`（要点）：`<ul><li>` で事実を3〜5点。すべて出典にある事実を自分の言葉で。
- `bodyHtml`（本文）：`<h3>` の小見出しを2〜4つ。背景、数字の比較、日系企業への影響、今後
の見通し。推測は「とみられる」「注目される」などと明示する。600字以上。
- `dataFigure` / `dataLabel` / `dataSource`：図版に載せる数字1つ（例：「5.1%」「7〜9
月期のGDP成長率」「インドネシア中央統計局、2026年11月5日」）。`dataFigure` は10字以内。
- `chart`（任意）：時系列や比較が出典にあるとき
`{"bars": [{"label": "7-9月", "value": 5.1, "display": "5.1%"}]}`。2〜6本、label 6字以
内、display 8字以内。値はすべて出典にあるもの。
- `sources`：2〜5件 `{name, title, url, date}`。実際に開いたURLだけ。
- `seoTitle` 32字以内、`seoDescription` 120字以内。
- `slug`：英小文字のキーワードをハイフンでつなぐ、80字以内、重複不可（例：indonesia-
gdp-q3-2026-5-1-percent）。
- `publishAt`：JST（+09:00）。実行時刻から30分以降、同じ回の記事は10分間隔でずらす（本数が多いときは夜間に回ってよい）。強い
記事を先に。
- `tags`：3〜8個（企業名、人名、制度名など）。
- HTML は `p, ul, ol, li, h3, strong, em, a` だけ。インラインの `style`、画像、
`<h1>` `<h2>` は使わない。

## 編集ルール（過去の事故から）

1. **仏暦**：タイの元記事の年は仏暦のことがある。西暦＝仏暦−543 に直す。2500年代の年を記
事に残さない。
2. **円換算**：外貨の金額には初出で円換算を付ける（例：「50兆ルピア（約4,700億円）」）。レー
トは `config/rates.json`（公表仲値、/daily-run が7日ごとに更新）か開いた出典のものを使い、「約」を付ける。
`lint_numbers.py` が rates.json で検算し、誤差5％超（桁の間違いを含む）は NG。2026年12月8日に「910億バーツ（約430億円）」（正しくは約4,300億円）と書いた。
3. **未完成の残り**：「insufficient」「TODO」などの作業用の言葉や、空の小見出しを残さな
い。
4. **重複**：直近30日に書いた出来事は、大きな新展開がない限り書かない。書く場合は続報とし
て新しい事実を中心にする。
5. **固有名詞**：企業名・人名は初出で現地語または英語の表記を併記する。
6. **単位**：billion＝10億、million＝100万、trillion＝1兆。見出し・リード・`dataFigure`・`seoTitle`・チャートの数字は本文と同じ値にする
（`lint_numbers.py` が突き合わせる）。2026年12月3日に「4.24 billion」を見出しで「4.24億ドル」と書いた（正しくは42.4億ドル）。英語の単位（billion など）を日本語の文に残さない。
7. **出典の鮮度**：`news` は少なくとも1件の出典が `publishAt` の48時間以内。すべてが3日より前なら `validate.py` が NG にする。
8. **相場（為替・株価）**：節目（最安値・最高値など）や政策対応が無ければ書かず、週に1本にまとめる。同じ国で直近7日に相場の記事があれば `validate.py` が警告する。

## 公開ルール（必ず守る）

1. **事実は出典からだけ**。数字、日付、人名、企業名、発言は、開いた出典にあるものだけ。出典
どうしが食い違う場合はそう書く。保存前にもう一度照らし合わせる。
2. **引用は短く**。直接引用は1出典につき1か所、短く（日本語なら50字未満、原文なら15語未
満）。それ以外は自分の言葉で書き、元記事の構成をなぞらない。
3. **自分の解説が半分以上**（`bodyHtml` が `summaryHtml` より長い）。
4. **情報漏えいの被害企業**は、企業自身か当局が認めた場合だけ名前を出す。それ以外は「ある〇
〇業の企業」とし、主張の出どころを書く。
5. **名誉毀損をしない**。裁判所・当局・本人が述べた範囲を超えて、犯罪や不正を断定しない。
6. **投資助言をしない**。個別銘柄の売買を勧めない。
7. **政治的な意見を書かない**。政策は中立に、ビジネスへの影響として伝える。

## コスト

モデルは Sonnet 系を基本とし、使用量が苦しいときは `researcher` だけ軽いモデルに落とす。`fact-checker` は落とさない。

1本あたりの検索は3〜6回。引用する記事だけを開く。本数は1日1か国あたり5〜10本（上のとおり）。
