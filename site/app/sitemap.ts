import type { MetadataRoute } from "next";
import { categories, countries, publishedArticles } from "@/lib/content";
import { absoluteUrl, articlePath } from "@/lib/site";
import { novelPath, pagePath, requiredStep, works } from "@/lib/novels";
import { JAPAN_NEWS_PATH, japanNewsPath, publishedJapanNews } from "@/lib/japan-news";

export const revalidate = 300;

export default function sitemap(): MetadataRoute.Sitemap {
  const articles = publishedArticles();
  const japanNews = publishedJapanNews();
  return [
    { url: absoluteUrl("/"), lastModified: articles[0]?.publishAt, changeFrequency: "hourly", priority: 1 },
    ...[...countries, ...categories].map((t) => ({
      url: absoluteUrl(`/category/${t.slug}/`),
      changeFrequency: "hourly" as const,
      priority: 0.7,
    })),
    { url: absoluteUrl("/trade-shows/"), changeFrequency: "weekly", priority: 0.6 },
    { url: absoluteUrl(JAPAN_NEWS_PATH), lastModified: japanNews[0]?.publishAt, changeFrequency: "hourly", priority: 0.7 },
    ...japanNews.map((n) => ({ url: absoluteUrl(japanNewsPath(n.slug)), lastModified: n.publishAt, priority: 0.5 })),
    // 小説。登録が要るページは検索に出さない（noindex）ので、登録なしで読めるページだけを載せる
    { url: absoluteUrl("/novel/"), changeFrequency: "weekly", priority: 0.6 },
    ...works.flatMap((w) => [
      { url: absoluteUrl(novelPath(w)), changeFrequency: "weekly" as const, priority: 0.6 },
      ...w.episodes.flatMap((e) =>
        e.pages.flatMap((_, i) => (requiredStep(w, e, i + 1) === 0 ? [{ url: absoluteUrl(pagePath(w, e, i + 1)), priority: 0.5 }] : [])),
      ),
    ]),
    ...articles.map((a) => ({
      url: absoluteUrl(articlePath(a.slug)),
      lastModified: a.updatedAt ?? a.publishAt,
      priority: 0.8,
    })),
  ];
}
