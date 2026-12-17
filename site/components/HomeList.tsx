import { notFound } from "next/navigation";
import { ArticleList, Pager } from "./ArticleList";
import { Sidebar } from "./Sidebar";
import { paginate, publishedArticles } from "@/lib/content";

/** 過去の新着（/page/N/）。旧サイトと同じく、すべての記事を新着順にさかのぼれる */
export function HomeList({ page }: { page: number }) {
  if (!Number.isInteger(page) || page < 2) notFound();
  const all = publishedArticles();
  const { items, pages } = paginate(all, page);
  if (page > pages) notFound();
  return (
    <main className="wrap has-side">
      <div className="main-col">
        <div className="section-head">
          <h2>新着ニュース</h2>
          <span className="meta">{page}ページ目 ／ 全{all.length.toLocaleString()}本</span>
        </div>
        <ArticleList articles={items} adAt={5} />
        <Pager base="/" page={page} pages={pages} />
      </div>
      <Sidebar />
    </main>
  );
}
