import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArticleList } from "@/components/ArticleList";
import { Sidebar } from "@/components/Sidebar";
import { articlesWithTag } from "@/lib/content";

// タグは数が多いので事前には作らず、初回アクセスで作る
export const revalidate = 300;
export function generateStaticParams() {
  return [];
}

type Props = { params: Promise<{ tag: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const tag = decodeURIComponent((await params).tag);
  return { title: `「${tag}」の記事`, alternates: { canonical: `/tag/${encodeURIComponent(tag)}/` } };
}

export default async function Page({ params }: Props) {
  const tag = decodeURIComponent((await params).tag);
  const articles = articlesWithTag(tag);
  if (articles.length === 0) notFound();
  return (
    <div className="container layout">
      <main>
        <h1 className="page-title">「{tag}」の記事</h1>
        <ArticleList articles={articles.slice(0, 60)} />
      </main>
      <Sidebar />
    </div>
  );
}
