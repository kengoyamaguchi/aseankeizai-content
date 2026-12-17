import type { Metadata } from "next";
import Link from "next/link";
import { PartnerInterviewForm } from "@/components/PartnerInterviewForm";
import { SITE_NAME } from "@/lib/site";

export const metadata: Metadata = {
  title: "Interview: Partnering with Japanese companies",
  description: "Southeast Asian companies looking for Japanese partners: tell us about your company. Publication is free.",
  alternates: { canonical: "/partner-interview/" },
};

// 東南アジアの企業向けの英語のページ。旧サイトの /partner-interview/ と同じ項目と文面
export default function Page() {
  return (
    <div className="container" style={{ padding: "24px 16px 64px" }}>
      <main className="prose" lang="en">
        <h1 className="page-title">Interview: Partnering with Japanese companies</h1>
        <p>
          {SITE_NAME} (aseankeizai.jp) is a Japanese-language business news site read by Japanese companies interested
          in Southeast Asia. We introduce Southeast Asian companies that want to work with Japanese partners. It takes
          about 10–15 minutes. Publication is free.
        </p>
        <p>
          <strong>You may answer in any language</strong> — English, Bahasa Indonesia, Tiếng Việt, ภาษาไทย, Filipino,
          Bahasa Melayu, Chinese, Japanese or any other. Our editors will translate your answers.
        </p>
        <PartnerInterviewForm />
        <section id="privacy" style={{ marginTop: 48, fontSize: 14, color: "var(--muted)" }}>
          <h2 style={{ fontSize: 16 }}>Privacy notice</h2>
          <p>
            Your answers are sent by email to our editorial team. We do not store them on this website. We use them to
            write an article about your company, to send you the article for checking, and to pass on inquiries from
            Japanese companies. Your contact details in section 6 are never published. Answers in section 4 are published
            only as combined statistics. To ask us to correct or delete your information, please write to{" "}
            <a href="mailto:japandesk@vri-holdings.com">japandesk@vri-holdings.com</a>. Full policy (Japanese):{" "}
            <Link href="/privacy/">Privacy policy</Link>.
          </p>
        </section>
      </main>
    </div>
  );
}
