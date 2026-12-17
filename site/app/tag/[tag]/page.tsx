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

// 旧サイトでナビから張っていたタグは、英字の slug を日本語のタグ名に読み替える
const TAG_SLUGS: Record<string, string> = { "company-interview": "企業インタビュー" };
const tagName = (raw: string) => {
  const t = decodeURIComponent(raw);
  return TAG_SLUGS[t] ?? t;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const tag = tagName((await params).tag);
  return { title: `「${tag}」の記事`, alternates: { canonical: `/tag/${encodeURIComponent(tag)}/` } };
}

export default async function Page({ params }: Props) {
  const tag = tagName((await params).tag);
  const articles = articlesWithTag(tag);
  if (articles.length === 0) notFound();
  return (
    <main className="wrap has-side">
      <div className="main-col">
        <div className="section-head">
          <h2>「{tag}」の記事</h2>
          <span className="meta">{articles.length}本</span>
        </div>
        <ArticleList articles={articles.slice(0, 60)} />
      </div>
      <Sidebar />
    </main>
  );
}
