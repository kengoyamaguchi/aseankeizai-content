// 日本企業ニュース（日本の企業・自治体の東南アジアに関わる動きを、一次情報だけから伝える短信）。
// データは scripts/prepare-content.mjs がリポジトリの japan-news/ から作る generated/japan-news.json にある。
// 形式は ../schema/japan-news.schema.json、検査は ../scripts/validate_japan_news.py。
import data from "@/generated/japan-news.json";

export type JapanNewsSource = {
  name: string;
  title: string;
  url: string;
  date: string;
  kind: "press-release" | "disclosure" | "company-site" | "official";
};

export type JapanNews = {
  slug: string;
  title: string;
  body: string;
  company: string;
  ticker?: string;
  corner: "現地展開" | "インバウンド" | "外国人材";
  kind: string;
  countries: string[];
  prefecture?: string;
  industry: string;
  amount?: string;
  announcedAt: string;
  startAt?: string;
  sources: JapanNewsSource[];
  publishAt: string;
  withdrawn?: boolean;
};

export const JAPAN_NEWS_PATH = "/japan-companies/";
export const JAPAN_NEWS_NAME = "日本企業ニュース";
export const japanNewsPath = (slug: string) => `${JAPAN_NEWS_PATH}${slug}/`;

/** 絞り込みの選択肢。slug は URL の ?corner= ・?country= に入る */
export const CORNERS: { name: JapanNews["corner"]; slug: string }[] = [
  { name: "現地展開", slug: "expansion" },
  { name: "インバウンド", slug: "inbound" },
  { name: "外国人材", slug: "talent" },
];
export const JN_COUNTRIES: { name: string; slug: string }[] = [
  { name: "インドネシア", slug: "indonesia" },
  { name: "ベトナム", slug: "vietnam" },
  { name: "タイ", slug: "thailand" },
  { name: "フィリピン", slug: "philippines" },
  { name: "マレーシア", slug: "malaysia" },
  { name: "シンガポール", slug: "singapore" },
  { name: "カンボジア", slug: "cambodia" },
  { name: "ミャンマー", slug: "myanmar" },
  { name: "ラオス", slug: "laos" },
  { name: "ブルネイ", slug: "brunei" },
  { name: "東南アジア", slug: "sea" },
];

export const SOURCE_KIND_LABEL: Record<JapanNewsSource["kind"], string> = {
  "press-release": "プレスリリース",
  disclosure: "適時開示",
  "company-site": "自社発表",
  official: "公式発表",
};

const all = (data as unknown as { items: JapanNews[] }).items;

function cutoff(): number {
  const now = Date.now();
  const pause = process.env.PUBLISH_PAUSE ? Date.parse(process.env.PUBLISH_PAUSE) : NaN;
  return Number.isNaN(pause) ? now : Math.min(now, pause);
}

const visible = (n: JapanNews, at: number) => !n.withdrawn && Date.parse(n.publishAt) <= at;

/** 今の時刻で表示してよい件。新しい順 */
export function publishedJapanNews(): JapanNews[] {
  const at = cutoff();
  return all.filter((n) => visible(n, at));
}

export function japanNewsBySlug(slug: string): JapanNews | undefined {
  const n = all.find((x) => x.slug === slug);
  return n && visible(n, cutoff()) ? n : undefined;
}

export function filterJapanNews(items: JapanNews[], corner?: string, country?: string): JapanNews[] {
  const c = CORNERS.find((x) => x.slug === corner)?.name;
  const k = JN_COUNTRIES.find((x) => x.slug === country)?.name;
  return items.filter((n) => (!c || n.corner === c) && (!k || n.countries.includes(k)));
}

/** 同じ企業、なければ同じ国・同じ区分の件（個別ページの下に出す） */
export function relatedJapanNews(base: JapanNews, n = 5): JapanNews[] {
  return publishedJapanNews()
    .filter((x) => x.slug !== base.slug)
    .map((x) => {
      let score = 0;
      if (x.company === base.company) score += 5;
      score += x.countries.filter((c) => base.countries.includes(c)).length * 2;
      if (x.corner === base.corner) score += 1;
      return { x, score };
    })
    .filter((r) => r.score > 1)
    .sort((a, b) => b.score - a.score || (a.x.publishAt < b.x.publishAt ? 1 : -1))
    .slice(0, n)
    .map((r) => r.x);
}

/** 見出しの横に出す場所（国。インバウンドで国内の場所があれば都道府県も） */
export function placeLabel(n: JapanNews): string {
  return [...n.countries, n.prefecture].filter(Boolean).join("・");
}
