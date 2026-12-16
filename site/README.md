# 東南アジア経済新聞 サイト（Vercel）

リポジトリ直下の `articles/` の記事 JSON をそのまま読んで配信する Next.js のサイト。WordPress もデータベースも使わない。

## 仕組み
- `npm run build` の前に `scripts/prepare-content.mjs` が `../articles`・`../taxonomy.json`・`../trade-shows`・`../images` を `generated/` と `public/images/` に用意する（どちらも git には入れない）。
- 記事は `publishAt` を過ぎたものだけを出す。トップ・一覧・記事・RSS・サイトマップは5分ごとに作り直す（ISR）ので、予約記事は公開時刻から最大約5分で出る。
- `config/publish_from.txt` より前の記事（WordPress でも公開しなかった下書き）は出さない。
- 取り下げは記事 JSON に `"withdrawn": true` を足して main に送る（ページは 404、一覧・RSS・サイトマップから消える）。
- 全記事を止めるときは Vercel の環境変数 `PUBLISH_PAUSE` に ISO 時刻を入れて再デプロイ（それより後の記事を出さない）。
- 自社広告は `content/promos.json` を直して main に送る。

## 新着メール（Resend）
- 購読：`/newsletter/` と各ページの購読欄 → 確認メール → リンクで Resend の Segment に登録（二重の確認）。
- 配信：Vercel Schedules（`vercel.json`）が毎朝7時に `/api/digest/daily/`、月曜7時5分に `/api/digest/weekly/` を呼び、Resend の Broadcast で送る。同じ日に2回呼ばれても名前で二重送信を防ぐ。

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
| `GOOGLE_SITE_VERIFICATION` | Search Console の認証（任意） |

## 手元で動かす
```
npm install
npm run dev
```
