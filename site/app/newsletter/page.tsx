import type { Metadata } from "next";
import Link from "next/link";
import { NewsletterForm } from "./NewsletterForm";

export const metadata: Metadata = { title: "ニュースレター", alternates: { canonical: "/newsletter/" } };

const messages: Record<string, string> = {
  done: "登録が完了しました。次の配信からお届けします。",
  expired: "確認リンクの期限が切れているか、正しくありません。お手数ですが、もう一度登録してください。",
  error: "登録を完了できませんでした。時間をおいてお試しください。",
  unsubscribed: "配信を停止しました。これまでご購読いただき、ありがとうございました。",
};

export default async function Page({ searchParams }: { searchParams: Promise<{ status?: string; unsubscribe?: string }> }) {
  const { status, unsubscribe } = await searchParams;
  return (
    <div className="container" style={{ padding: "24px 16px 64px" }}>
      <main className="prose">
        <h1 className="page-title">ニュースレター</h1>
        {status && messages[status] && <p role="status"><strong>{messages[status]}</strong></p>}
        {unsubscribe && (
          <form className="newsletter-unsub" method="post" action="/api/unsubscribe/">
            <p>
              <strong>メール配信を停止しますか？</strong>
              <br />
              下のボタンを押すと、毎朝・週1回のまとめメールが届かなくなります。
            </p>
            <input type="hidden" name="token" value={unsubscribe} />
            <button type="submit">配信を停止する</button>
          </form>
        )}
        <p>東南アジア6か国の経済ニュースを、メールでまとめてお届けします。無料です。</p>
        <ul>
          <li>毎朝のまとめ：毎朝7時に、前日の新着をすべて国別にお送りします。</li>
          <li>週間まとめ：毎週月曜の朝7時に、1週間の主な記事をお送りします。</li>
          <li>読みたい国とカテゴリーを選べます。選ばなければ、すべての記事をお送りします。</li>
        </ul>
        <p style={{ fontSize: 14 }}>既に登録している方も、ここで登録し直すと配信の設定を変えられます。</p>
        <NewsletterForm />
        <p style={{ fontSize: 13, color: "var(--muted)" }}>
          登録すると確認メールが届きます。メールのリンクを開くと登録が完了します。配信停止はメール内のリンクからいつでもできます。
          いただいたメールアドレスは配信のためだけに使います（<Link href="/privacy/">プライバシーポリシー</Link>）。
        </p>
      </main>
    </div>
  );
}
