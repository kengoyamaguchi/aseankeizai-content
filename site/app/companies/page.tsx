import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { WpPageView } from "@/components/WpPageView";
import { fixedPage } from "@/lib/pages";

export const metadata: Metadata = { title: "企業図鑑", alternates: { canonical: "/companies/" } };

export default function Page() {
  const page = fixedPage("companies");
  if (!page) notFound();
  return <WpPageView page={page} />;
}
