import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { WpPageView } from "@/components/WpPageView";
import { term, glossary } from "@/lib/pages";

export function generateStaticParams() {
  return glossary.map((p) => ({ slug: p.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = term(decodeURIComponent((await params).slug));
  return p ? { title: `${p.title}（用語集）`, alternates: { canonical: `/glossary/${p.slug}/` } } : {};
}

export default async function Page({ params }: Props) {
  const p = term(decodeURIComponent((await params).slug));
  if (!p) notFound();
  return <WpPageView page={p} />;
}
