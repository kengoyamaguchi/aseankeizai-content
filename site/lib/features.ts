// 特集（/features/）の読み込み。データは scripts/prepare-content.mjs がリポジトリ直下の features/ から作る。
// 特集は不定期で、お題は毎回変わる。公開時刻（publishAt）より前の特集は、タブにも一覧にもページにも出さない。
import data from "@/generated/features.json";
import { cutoff } from "@/lib/content";

export type FeaturePage = {
  slug: string;
  /** ページの短い名前（国名など）。目次と前後の案内に出す */
  label: string;
  title: string;
  summary: string;
  hero?: string;
  heroAlt?: string;
  /** 下に並べる本紙記事の slug */
  related: string[];
  html: string;
};
export type Feature = {
  slug: string;
  title: string;
  /** 題名の折り返し位置（一覧の見出し） */
  titleParts?: string[];
  /** 表紙に重ねる題名（1行ずつ） */
  coverTitle?: string[];
  sub: string;
  lead: string;
  note?: string;
  kicker?: string;
  pagesLabel?: string;
  pageUnit?: string;
  publishAt: string;
  cover?: string;
  og?: string;
  hubHtml: string;
  pages: FeaturePage[];
};

/** すべての特集（公開前のものも含む）。新しい順 */
export const allFeatures = (data as unknown as { features: Feature[] }).features;

export const FEATURES_PATH = "/features/";
export const featurePath = (f: Feature) => `/features/${f.slug}/`;
export const featurePagePath = (f: Feature, p: FeaturePage) => `/features/${f.slug}/${p.slug}/`;

/** 公開時刻を過ぎているか。記事と同じ公開の線（PUBLISH_PAUSE）に従う */
export const isLive = (f: Feature, at = cutoff()) => Date.parse(f.publishAt) <= at;
/** 今の時刻で出してよい特集。新しい順 */
export function liveFeatures(): Feature[] {
  const at = cutoff();
  return allFeatures.filter((f) => isLive(f, at));
}
export const featureBySlug = (slug: string) => allFeatures.find((f) => f.slug === slug);

/** いちばん早い公開時刻（ミリ秒）。ヘッダーの「特集」タブはこの時刻から出す。特集が無ければ null */
export const firstFeatureAt = allFeatures.length ? Math.min(...allFeatures.map((f) => Date.parse(f.publishAt))) : null;

/** 「2026年12月31日」 */
export function featureDate(f: Feature) {
  const d = new Date(Date.parse(f.publishAt) + 9 * 3600_000);
  return `${d.getUTCFullYear()}年${d.getUTCMonth() + 1}月${d.getUTCDate()}日`;
}
