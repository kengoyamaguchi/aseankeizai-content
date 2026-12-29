// 記事の読み込みは、このファイルの1か所にまとめる。
// データは scripts/prepare-content.mjs がリポジトリの articles/ から作る generated/ にある。
import data from "@/generated/articles.json";
import taxonomy from "@/generated/taxonomy.json";

export type ChartBar = { label: string; value: number; display: string };
export type Source = { name: string; title: string; url: string; date?: string };
export type Correction = { date: string; text: string };

export type Article = {
  slug: string;
  title: string;
  seoTitle: string;
  lead: string;
  seoDescription: string;
  summaryHtml: string;
  bodyHtml: string;
  /** 旧サイトのまとめ記事などは国・分野が無いことがある */
  country: string | null;
  category: string | null;
  articleType: "news" | "analysis" | "explainer";
  tags: string[];
  sources: Source[];
  publishAt: string;
  heroImage?: string;
  dataFigure?: string;
  dataLabel?: string;
  dataSource?: string;
  chart?: { bars: ChartBar[] };
  // 新サイトで足す任意の項目（第5章）
  updatedAt?: string;
  corrections?: Correction[];
  withdrawn?: boolean;
  /** WordPress から移した旧記事（本文は WordPress の HTML のまま） */
  legacy?: boolean;
};

/** name は記事 JSON の値、slug は URL（WordPress と同じ）、label は画面の表示名 */
export type Term = { name: string; slug: string; label?: string; digest?: boolean };

const all = (data as { articles: Article[] }).articles;

export const countries: Term[] = taxonomy.countries;
/** 分野。朝・週間のまとめ（digest）を含む */
export const categories: Term[] = taxonomy.categories;
export const topicCategories = categories.filter((c) => !c.digest);
export const termLabel = (t: Term) => t.label ?? t.name;

const countrySlugByName = new Map(countries.map((c) => [c.name, c.slug]));
const categorySlugByName = new Map(categories.map((c) => [c.name, c.slug]));

export function countrySlug(name: string | null) {
  return name ? countrySlugByName.get(name) : undefined;
}
export function categorySlug(name: string | null) {
  return name ? categorySlugByName.get(name) : undefined;
}
export function termBySlug(slug: string): (Term & { kind: "country" | "category" }) | undefined {
  const c = countries.find((t) => t.slug === slug);
  if (c) return { ...c, kind: "country" };
  const k = categories.find((t) => t.slug === slug);
  if (k) return { ...k, kind: "category" };
  return undefined;
}

// 公開の線。PUBLISH_PAUSE（ISO の時刻）を入れると、その時刻より後の記事を出さない（第5.3節）
export function cutoff(): number {
  const now = Date.now();
  const pause = process.env.PUBLISH_PAUSE ? Date.parse(process.env.PUBLISH_PAUSE) : NaN;
  return Number.isNaN(pause) ? now : Math.min(now, pause);
}

export type ArticleState = "visible" | "scheduled" | "withdrawn" | "missing";

export function stateOf(a: Article | undefined, at = cutoff()): ArticleState {
  if (!a) return "missing";
  if (a.withdrawn) return "withdrawn";
  // WordPress 時代の publish_from より前の記事も、新サイトではすべて出す
  return Date.parse(a.publishAt) <= at ? "visible" : "scheduled";
}

/** 今の時刻で表示してよい記事。新しい順 */
export function publishedArticles(): Article[] {
  const at = cutoff();
  return all.filter((a) => stateOf(a, at) === "visible");
}

export function articleBySlug(slug: string): { article?: Article; state: ArticleState } {
  const article = all.find((a) => a.slug === slug);
  return { article, state: stateOf(article) };
}

/** ビルド時に事前生成する記事（直近30日）。それより前は初回アクセスで作る */
export function recentSlugs(days = 30): string[] {
  const since = Date.now() - days * 86400_000;
  return publishedArticles()
    .filter((a) => Date.parse(a.publishAt) >= since)
    .map((a) => a.slug);
}

export function articlesInTerm(term: Term & { kind: "country" | "category" }): Article[] {
  return publishedArticles().filter((a) =>
    term.kind === "country" ? a.country === term.name : a.category === term.name,
  );
}

export function articlesWithTag(tag: string): Article[] {
  return publishedArticles().filter((a) => a.tags.includes(tag));
}

/** 「あわせて読みたい」：同じ国・分野・タグが多いものを上に */
export function relatedArticles(base: Article, n = 6): Article[] {
  return publishedArticles()
    .filter((a) => a.slug !== base.slug)
    .map((a) => {
      let score = 0;
      if (a.country === base.country) score += 2;
      if (a.category === base.category) score += 1;
      score += a.tags.filter((t) => base.tags.includes(t)).length * 3;
      return { a, score };
    })
    .filter((x) => x.score > 0)
    .sort((x, y) => y.score - x.score || (x.a.publishAt < y.a.publishAt ? 1 : -1))
    .slice(0, n)
    .map((x) => x.a);
}

/** 期間内に公開された記事（新着メール用）。from は含まず to は含む */
export function articlesPublishedBetween(from: Date, to: Date): Article[] {
  return publishedArticles().filter((a) => {
    const t = Date.parse(a.publishAt);
    return t > from.getTime() && t <= to.getTime();
  });
}

export const PAGE_SIZE = 30;
export function paginate<T>(items: T[], page: number) {
  const pages = Math.max(1, Math.ceil(items.length / PAGE_SIZE));
  return { items: items.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE), pages };
}
