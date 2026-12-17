import { notFound } from "next/navigation";
import { ArticleList, Pager } from "./ArticleList";
import { Sidebar } from "./Sidebar";
import { articlesInTerm, paginate, termBySlug, termLabel } from "@/lib/content";

/** 国別・分野別の一覧（/category/<slug>/ と /category/<slug>/page/N/）。旧サイトの .stream と同じ形 */
export function TermPage({ slug, page }: { slug: string; page: number }) {
  const term = termBySlug(slug);
  if (!term || !Number.isInteger(page) || page < 1) notFound();
  const all = articlesInTerm(term);
  const { items, pages } = paginate(all, page);
  if (page > pages) notFound();
  return (
    <main className="wrap has-side">
      <div className="main-col">
        <div className="section-head">
          <h2>{term.digest ? termLabel(term) : `${termLabel(term)}のニュース`}</h2>
          <span className="meta">
            {page > 1 && `${page}ページ目 ／ `}全{all.length.toLocaleString()}本
          </span>
        </div>
        <ArticleList articles={items} adAt={5} />
        <Pager base={`/category/${term.slug}/`} page={page} pages={pages} />
      </div>
      <Sidebar />
    </main>
  );
}
