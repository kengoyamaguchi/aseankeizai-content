import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { WpPageView } from "@/components/WpPageView";
import { fixedPage } from "@/lib/pages";

export const metadata: Metadata = { title: "プライバシーポリシー", alternates: { canonical: "/privacy/" } };

// 文面は旧サイトの固定ページ（legacy/pages/privacy.json）をそのまま使う
export default function Page() {
  const page = fixedPage("privacy");
  if (!page) notFound();
  return <WpPageView page={page} />;
}
