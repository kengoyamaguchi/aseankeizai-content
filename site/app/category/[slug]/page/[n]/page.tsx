import type { Metadata } from "next";
import { TermPage } from "@/components/TermPage";
import { termBySlug, termLabel } from "@/lib/content";

export const revalidate = 300;
// 初回アクセスで作り、以後5分ごとに作り直す
export function generateStaticParams() {
  return [];
}

type Props = { params: Promise<{ slug: string; n: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug, n } = await params;
  const term = termBySlug(slug);
  return term
    ? { title: `${termLabel(term)}（${n}ページ目）`, alternates: { canonical: `/category/${term.slug}/page/${n}/` } }
    : {};
}

export default async function Page({ params }: Props) {
  const { slug, n } = await params;
  return <TermPage slug={slug} page={Number(n)} />;
}
