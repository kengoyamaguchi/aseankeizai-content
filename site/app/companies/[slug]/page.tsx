import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { WpPageView } from "@/components/WpPageView";
import { company, companies } from "@/lib/pages";

export function generateStaticParams() {
  return companies.map((p) => ({ slug: p.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = company(decodeURIComponent((await params).slug));
  return p ? { title: `${p.title}（企業図鑑）`, alternates: { canonical: `/companies/${p.slug}/` } } : {};
}

export default async function Page({ params }: Props) {
  const p = company(decodeURIComponent((await params).slug));
  if (!p) notFound();
  return <WpPageView page={p} />;
}
