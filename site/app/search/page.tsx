import type { Metadata } from "next";
import { ArticleList } from "@/components/ArticleList";
import { Sidebar } from "@/components/Sidebar";
import { countries, publishedArticles } from "@/lib/content";

export const metadata: Metadata = { title: "記事検索", robots: { index: false } };

type Props = { searchParams: Promise<{ q?: string; country?: string }> };

/** 見出し・リード・タグを語句で引く。日本語は分かち書きせず、部分一致で探す */
export default async function SearchPage({ searchParams }: Props) {
  const { q = "", country = "" } = await searchParams;
  const words = q.trim().toLowerCase().split(/\s+/).filter(Boolean).slice(0, 5);
  const countryName = countries.find((c) => c.slug === country)?.name;
  const hits = words.length
    ? publishedArticles()
        .filter((a) => !countryName || a.country === countryName)
        .filter((a) => {
          const text = `${a.title} ${a.lead} ${a.tags.join(" ")}`.toLowerCase();
          return words.every((w) => text.includes(w));
        })
        .slice(0, 100)
    : [];
  return (
    <div className="container layout">
      <main>
        <h1 className="page-title">記事検索</h1>
        <form action="/search/" className="search" style={{ margin: "12px 0 20px" }}>
          <input type="search" name="q" defaultValue={q} placeholder="語句" aria-label="語句" />
          <select name="country" defaultValue={country} aria-label="国">
            <option value="">すべての国</option>
            {countries.map((c) => (
              <option key={c.slug} value={c.slug}>
                {c.name}
              </option>
            ))}
          </select>
          <button type="submit">検索</button>
        </form>
        {words.length > 0 && <p>{hits.length === 100 ? "100件以上" : `${hits.length}件`}見つかりました。</p>}
        <ArticleList articles={hits} />
      </main>
      <Sidebar />
    </div>
  );
}
