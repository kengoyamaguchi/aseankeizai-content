import type { Metadata } from "next";
import { TermPage } from "@/components/TermPage";
import { categories, countries, termBySlug, termLabel } from "@/lib/content";

export const revalidate = 300;
export function generateStaticParams() {
  return [...countries, ...categories].map((t) => ({ slug: t.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const term = termBySlug((await params).slug);
  return term ? { title: term.digest ? termLabel(term) : `${termLabel(term)}のニュース`, alternates: { canonical: `/category/${term.slug}/` } } : {};
}

export default async function Page({ params }: Props) {
  return <TermPage slug={(await params).slug} page={1} />;
}
