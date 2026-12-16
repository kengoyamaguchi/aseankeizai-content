import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";

export const metadata: Metadata = { title: "ご要望", alternates: { canonical: "/request/" } };

/** 旧サイトの「ご要望」ページ。問い合わせフォームを「ご要望」を選んだ状態で出す */
export default function Page() {
  return (
    <div className="container" style={{ padding: "24px 16px 64px" }}>
      <main className="prose">
        <h1 className="page-title">ご要望</h1>
        <p>取り上げてほしい国・業界・企業の話題や、サイトへのご意見をお寄せください。</p>
        <ContactForm defaultTopic="request" />
      </main>
    </div>
  );
}
