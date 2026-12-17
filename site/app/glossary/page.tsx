import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { WpPageView } from "@/components/WpPageView";
import { fixedPage } from "@/lib/pages";

export const metadata: Metadata = { title: "用語集", alternates: { canonical: "/glossary/" } };

export default function Page() {
  const page = fixedPage("glossary");
  if (!page) notFound();
  return <WpPageView page={page} />;
}
