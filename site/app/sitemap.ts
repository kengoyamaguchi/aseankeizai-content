import type { MetadataRoute } from "next";
import { categories, countries, publishedArticles } from "@/lib/content";
import { absoluteUrl, articlePath } from "@/lib/site";

export const revalidate = 300;

export default function sitemap(): MetadataRoute.Sitemap {
  const articles = publishedArticles();
  return [
    { url: absoluteUrl("/"), lastModified: articles[0]?.publishAt, changeFrequency: "hourly", priority: 1 },
    ...[...countries, ...categories].map((t) => ({
      url: absoluteUrl(`/category/${t.slug}/`),
      changeFrequency: "hourly" as const,
      priority: 0.7,
    })),
    { url: absoluteUrl("/trade-shows/"), changeFrequency: "weekly", priority: 0.6 },
    ...articles.map((a) => ({
      url: absoluteUrl(articlePath(a.slug)),
      lastModified: a.updatedAt ?? a.publishAt,
      priority: 0.8,
    })),
  ];
}
