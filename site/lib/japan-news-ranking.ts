// 日本企業ニュースの「よく読まれている」。個別ページが開かれた回数（lib/views.ts の jn: の箱）で並べる。
import { japanNewsBySlug, type JapanNews } from "@/lib/japan-news";
import { topViewed } from "@/lib/views";

const MIN = 3; // 読まれた件がこれより少ないあいだは、順位として出さない

/** 直近7日の閲覧が多い順。足りない分は直近30日の順位で補う。公開中でない件は除く */
export async function popularJapanNews(n = 5): Promise<JapanNews[]> {
  const ranking = await topViewed("japan");
  if (!ranking) return [];
  const slugs = new Set([...ranking.lists.week, ...ranking.lists.month].map((r) => r.slug));
  const items = [...slugs].map((s) => japanNewsBySlug(s)).filter((x): x is JapanNews => Boolean(x));
  return items.length >= MIN ? items.slice(0, n) : [];
}
