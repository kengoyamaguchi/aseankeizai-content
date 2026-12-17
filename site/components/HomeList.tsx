import { notFound } from "next/navigation";
import { ArticleList, Pager } from "./ArticleList";
import { Sidebar } from "./Sidebar";
import { SubscribeForm } from "./SubscribeForm";
import { paginate, publishedArticles } from "@/lib/content";

/** トップ（/）と過去の新着（/page/N/）。1ページ30本で、すべての記事をさかのぼれる */
export function HomeList({ page, children }: { page: number; children?: React.ReactNode }) {
  if (!Number.isInteger(page) || page < 1) notFound();
  const all = publishedArticles();
  const { items, pages } = paginate(all, page);
  if (page > pages) notFound();
  return (
    <div className="container layout">
      <main>
        <h1 className="page-title">
          {page === 1 ? "新着ニュース" : `過去のニュース（${page}ページ目）`}
        </h1>
        <p style={{ fontSize: 13, color: "var(--muted)", margin: 0 }}>全{all.length}本</p>
        <ArticleList articles={items} />
        <Pager base="/" page={page} pages={pages} />
        {page === 1 && (
          <div style={{ marginTop: 32 }}>
            <SubscribeForm />
          </div>
        )}
      </main>
      <Sidebar />
      {children}
    </div>
  );
}
