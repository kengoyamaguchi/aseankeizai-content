import { notFound } from "next/navigation";
import { ArticleList, Pager } from "./ArticleList";
import { Sidebar } from "./Sidebar";
import { articlesInTerm, paginate, termBySlug, termLabel } from "@/lib/content";

/** 国別・分野別の一覧（/category/<slug>/ と /category/<slug>/page/N/） */
export function TermPage({ slug, page }: { slug: string; page: number }) {
  const term = termBySlug(slug);
  if (!term || !Number.isInteger(page) || page < 1) notFound();
  const { items, pages } = paginate(articlesInTerm(term), page);
  if (page > pages) notFound();
  return (
    <div className="container layout">
      <main>
        <h1 className="page-title">
          {term.digest ? termLabel(term) : `${termLabel(term)}のニュース`}{page > 1 && `（${page}ページ目）`}
        </h1>
        <ArticleList articles={items} />
        <Pager base={`/category/${term.slug}/`} page={page} pages={pages} />
      </main>
      <Sidebar />
    </div>
  );
}
