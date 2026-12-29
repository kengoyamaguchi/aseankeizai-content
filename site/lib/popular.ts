// 「よく読まれている記事」。通常の記事と日本企業ニュースをまとめて、個別ページが開かれた回数の多い順に並べる。
import { articleBySlug } from "@/lib/content";
import { japanNewsBySlug, JAPAN_NEWS_NAME, japanNewsPath } from "@/lib/japan-news";
import { articlePath } from "@/lib/site";
import { topViewed, type RankWindow } from "@/lib/views";

export type PopularItem = { href: string; title: string; publishAt: string; country?: string | null; section?: string | null };

const MIN = 3; // 読まれた記事がこれより少ないあいだは、順位として出さない

/** 直近7日の閲覧が多い順。足りない分は直近30日の順位で補う。公開中でない記事は除く */
export async function popularNews(n = 10): Promise<PopularItem[]> {
  const [articles, japan] = await Promise.all([topViewed("article"), topViewed("japan")]);
  const ranked = (w: RankWindow) =>
    [
      ...(articles?.lists[w] ?? []).map((r) => ({ ...r, kind: "article" as const })),
      ...(japan?.lists[w] ?? []).map((r) => ({ ...r, kind: "japan" as const })),
    ].sort((a, b) => b.views - a.views);

  const items = new Map<string, PopularItem>();
  for (const r of [...ranked("week"), ...ranked("month")]) {
    if (items.size >= n) break;
    if (r.kind === "japan") {
      const j = japanNewsBySlug(r.slug);
      if (j && !items.has(japanNewsPath(j.slug))) {
        items.set(japanNewsPath(j.slug), {
          href: japanNewsPath(j.slug), title: j.title, publishAt: j.publishAt, country: j.countries[0], section: JAPAN_NEWS_NAME,
        });
      }
    } else {
      const { article: a, state } = articleBySlug(r.slug);
      if (a && state === "visible" && !items.has(articlePath(a.slug))) {
        items.set(articlePath(a.slug), {
          href: articlePath(a.slug), title: a.title, publishAt: a.publishAt, country: a.country, section: a.category,
        });
      }
    }
  }
  return items.size >= MIN ? [...items.values()] : [];
}
