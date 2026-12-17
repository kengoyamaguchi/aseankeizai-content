import type { Metadata } from "next";
import { ArticleList } from "@/components/ArticleList";
import { Sidebar } from "@/components/Sidebar";
import { countries, publishedArticles, topicCategories } from "@/lib/content";

export const metadata: Metadata = { title: "記事検索", robots: { index: false } };

// sbd_c・sbd_g は旧サイトの検索（/?s=…&sbd_c=国&sbd_g=分野）から転送されてきたときの名前
type Props = { searchParams: Promise<{ q?: string; country?: string; category?: string; sbd_c?: string; sbd_g?: string }> };

/**
 * 見出し・リード・タグを語句で引き、国と分野で絞る（ヘッダーの検索窓から来る）。
 * 日本語は分かち書きせず、部分一致で探す
 */
export default async function SearchPage({ searchParams }: Props) {
  const sp = await searchParams;
  const q = sp.q ?? "";
  const country = sp.country || sp.sbd_c || "";
  const category = sp.category || sp.sbd_g || "";
  const words = q.trim().toLowerCase().split(/\s+/).filter(Boolean).slice(0, 5);
  const countryName = countries.find((c) => c.slug === country)?.name;
  const categoryName = topicCategories.find((c) => c.slug === category)?.name;
  const filtered = words.length > 0 || countryName || categoryName;
  const hits = filtered
    ? publishedArticles()
        .filter((a) => !countryName || a.country === countryName)
        .filter((a) => !categoryName || a.category === categoryName)
        .filter((a) => {
          const text = `${a.title} ${a.lead} ${a.tags.join(" ")}`.toLowerCase();
          return words.every((w) => text.includes(w));
        })
    : [];
  const label = [q.trim() && `「${q.trim()}」`, countryName, categoryName].filter(Boolean).join("・");
  return (
    <main className="wrap has-side">
      <div className="main-col">
        <h1 className="search-title">
          {filtered ? `${label}の検索結果` : "記事検索"}
          {filtered && <span className="count">{hits.length.toLocaleString()}件{hits.length > 100 && "（新しい100件を表示）"}</span>}
        </h1>
        {!filtered && <p className="empty">上の検索窓に語句を入れるか、国・カテゴリーを選んでください。</p>}
        {filtered && hits.length === 0 && <p className="empty">該当する記事は見つかりませんでした。</p>}
        <ArticleList articles={hits.slice(0, 100)} />
      </div>
      <Sidebar />
    </main>
  );
}
