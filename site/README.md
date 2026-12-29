# 東南アジア経済新聞 サイト（Vercel）

リポジトリ直下の `articles/` の記事 JSON をそのまま読んで配信する Next.js のサイト。WordPress もデータベースも使わない。

## 仕組み
- `npm run build` の前に `scripts/prepare-content.mjs` が `../articles`・`../taxonomy.json`・`../trade-shows`・`../images` を `generated/` と `public/images/` に用意する（どちらも git には入れない）。
- 記事は `publishAt` を過ぎたものだけを出す。トップ・一覧・記事・RSS・サイトマップは5分ごとに作り直す（ISR）ので、予約記事は公開時刻から最大約5分で出る。
- `config/publish_from.txt` は使わない。リポジトリにある記事はすべて出す（取り下げたものを除く）。
- 取り下げは記事 JSON に `"withdrawn": true` を足して main に送る（ページは 404、一覧・RSS・サイトマップから消える）。
- 全記事を止めるときは Vercel の環境変数 `PUBLISH_PAUSE` に ISO 時刻を入れて再デプロイ（それより後の記事を出さない）。
- 自社広告は `content/promos.json` を直して main に送る。

## 日本企業ニュース（/japan-companies/）
- リポジトリ直下の `japan-news/YYYY-MM-DD/<slug>.json`（形式は `schema/japan-news.schema.json`）を `prepare-content.mjs` が `generated/japan-news.json` にまとめる。`publishAt` を過ぎたものだけを出す。取り下げは `"withdrawn": true`。
- 一覧 `/japan-companies/`（区分・国で絞り込み。絞り込みと2ページ目以降は noindex）、個別 `/japan-companies/<slug>/`。
- ヘッダーのタブ（旧「ウィークリーまとめ」の位置）と、右の列の新着枠（旧「よく読まれている記事」の位置）から入る。週間まとめの旧記事は `/category/weekly/` に残る。

## 新着メール（Resend）
- 購読：`/newsletter/` と各ページの購読欄 → 確認メール → リンクで Resend の Segment に登録（二重の確認）。
- 配信：Vercel Schedules（`vercel.json`）が毎朝7時に `/api/digest/daily/`、月曜7時5分に `/api/digest/weekly/` を呼び、Resend の Broadcast で送る。同じ日に2回呼ばれても名前で二重送信を防ぐ。

## 小説（/novel/）
- 作品はリポジトリ直下の `novels/<作品>/`（`novels/README.md`）。ビルドの前に `prepare-content.mjs` が `generated/novels.json` と `public/novels/` を作る。
- 1話を `<!--nextpage-->` でページに分け、1ページ1URL（`/novel/<作品>/<巻-話>/` と `/…/2/`）。全ページをビルドのときに作る。
- 登録は2段階。`work.json` の `gates` の位置から先は、ページに本文を入れず `/api/novel/page/` から渡す（ログインの段階を Cookie で確かめる）。
  - ステップ1：メールアドレス → ログイン用リンク（24時間有効）→ Resend の購読者の Segment に登録し、Topic「小説の新作のお知らせ」を受け取るにする。ニュースレターは任意で選べる。
  - ステップ2：3つの質問（困りごと・業種・役職）→ Resend の連絡先のプロパティ（`novel_*`）に保存。
  - 同意の記録（日時・画面・文言の版）も連絡先のプロパティに残る。文言を変えたら `lib/novel-profile.ts` の `CONSENT_VERSION` を替える。
- しおり（読んだ位置）はブラウザに残す。GA4 に `novel_page_view`・`novel_page_complete`・`gate_view`・`sign_up`・`profile_complete` などを送る。
- 登録が要るページは noindex。サイトマップには登録なしで読めるページだけを載せる。

## 特集（/features/）
- 特集はリポジトリ直下の `features/<特集>/`（`features/README.md`）。ビルドの前に `prepare-content.mjs` が `generated/features.json` と `public/features/` を作る。
- 一覧 `/features/`、特集のトップ `/features/<特集>/`、中の記事 `/features/<特集>/<ページ>/`。
- `feature.json` の `publishAt` より前は、ヘッダーの「特集」タブも、ページも、サイトマップも出ない（404）。時刻を過ぎると5分以内に出る。公開前の特集のページは作り置きせず、公開後の最初のアクセスで作る。作り置きのページのタブは、読者のブラウザーの時計で出す（`TimedNavLink`）。
- 本文の HTML は `lib/sanitize.ts` の `cleanFeatureHtml` を通す。見た目は `app/globals.css` の「特集」の節。

## 問い合わせフォーム
- `/contact/` と `/request/`（ご要望）。送信内容は保存せず、Resend で `CONTACT_TO` 宛てにメールで届く。返信すると送信者に届く（reply-to）。

## Vercel の設定
- Root Directory：`site`（「Root Directory の外のファイルを含める」を有効のまま）
- 環境変数：

| 名前 | 用途 |
|---|---|
| `RESEND_API_KEY` | Resend の API キー |
| `NEWSLETTER_FROM` | 送信元（例 `東南アジア経済新聞 <news@aseankeizai.jp>`。Resend でドメイン認証が必要） |
| `RESEND_SEGMENT_DAILY` / `RESEND_SEGMENT_WEEKLY` | 毎朝・週間の購読者の Segment ID |
| `SUBSCRIBE_SECRET` | 確認リンクの署名用。32文字以上のランダムな文字列 |
| `CRON_SECRET` | 配信の呼び出しを確かめる。16文字以上のランダムな文字列 |
| `SENDER_ADDRESS` | メール末尾に出す送信者の住所（特定電子メール法） |
| `CONTACT_TO` | 問い合わせの通知先（既定 `japandesk@vri-holdings.com`。複数はカンマ区切り） |
| `NEXT_PUBLIC_GA_ID` | GA4 の測定 ID（今のものを続ける） |
| `NOVEL_SECRET` | 小説のログインの署名用。32文字以上のランダムな文字列（無ければ `SUBSCRIBE_SECRET` を使う） |
| `GOOGLE_SITE_VERIFICATION` | Search Console の認証（任意） |

## 手元で動かす
```
npm install
npm run dev
```
