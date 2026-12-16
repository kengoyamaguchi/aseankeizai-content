import type { Metadata } from "next";
import Link from "next/link";
import { NewsletterForm } from "./NewsletterForm";

export const metadata: Metadata = { title: "ニュースレター", alternates: { canonical: "/newsletter/" } };

const messages: Record<string, string> = {
  done: "登録が完了しました。次の配信からお届けします。",
  expired: "確認リンクの期限が切れているか、正しくありません。お手数ですが、もう一度登録してください。",
  error: "登録を完了できませんでした。時間をおいてお試しください。",
};

export default async function Page({ searchParams }: { searchParams: Promise<{ status?: string }> }) {
  const { status } = await searchParams;
  return (
    <div className="container" style={{ padding: "24px 16px 64px" }}>
      <main className="prose">
        <h1 className="page-title">ニュースレター</h1>
        {status && messages[status] && <p role="status"><strong>{messages[status]}</strong></p>}
        <p>東南アジア6か国の経済ニュースを、メールでまとめてお届けします。無料です。</p>
        <ul>
          <li>毎朝のまとめ：毎朝7時に、前日の新着をすべて国別にお送りします。</li>
          <li>週間まとめ：毎週月曜の朝7時に、1週間の主な記事をお送りします。</li>
        </ul>
        <NewsletterForm />
        <p style={{ fontSize: 13, color: "var(--muted)" }}>
          登録すると確認メールが届きます。メールのリンクを開くと登録が完了します。配信停止はメール内のリンクからいつでもできます。
          いただいたメールアドレスは配信のためだけに使います（<Link href="/privacy/">プライバシーポリシー</Link>）。
        </p>
      </main>
    </div>
  );
}
