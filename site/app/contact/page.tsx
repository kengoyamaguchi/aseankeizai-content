import type { Metadata } from "next";
import Link from "next/link";
import { ContactForm } from "@/components/ContactForm";

export const metadata: Metadata = { title: "お問い合わせ", alternates: { canonical: "/contact/" } };

export default function Page() {
  return (
    <div className="container" style={{ padding: "24px 16px 64px" }}>
      <main className="prose">
        <h1 className="page-title">お問い合わせ</h1>
        <p>
          記事の内容、訂正のご指摘、掲載・取材のご相談、広告のお問い合わせなどは、こちらからお送りください。
          担当者よりメールでご連絡します。
        </p>
        <ContactForm />
        <p style={{ fontSize: 13, color: "var(--muted)" }}>
          いただいた情報は、お問い合わせへの対応のためだけに使います（
          <Link href="/privacy/">プライバシーポリシー</Link>）。
        </p>
      </main>
    </div>
  );
}
