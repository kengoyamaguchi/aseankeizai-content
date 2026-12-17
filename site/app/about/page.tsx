import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { WpPageView } from "@/components/WpPageView";
import { fixedPage } from "@/lib/pages";

export const metadata: Metadata = { title: "運営者情報・編集方針", alternates: { canonical: "/about/" } };

// 文面は旧サイトの固定ページ（legacy/pages/about.json）をそのまま使う
export default function Page() {
  const page = fixedPage("about");
  if (!page) notFound();
  return <WpPageView page={page} />;
}
