export const SITE_URL = (process.env.SITE_URL ?? "https://aseankeizai.jp").replace(/\/$/, "");
export const SITE_NAME = "東南アジア経済新聞";
export const SITE_DESCRIPTION =
  "インドネシア、ベトナム、タイ、フィリピン、マレーシア、シンガポールの経済ニュースを、現地報道と公的統計から日本語で伝える。";
export const PUBLISHER = "株式会社VRIHoldings";

/** 記事の URL。WordPress と同じく末尾にスラッシュを付ける */
export function articlePath(slug: string) {
  return `/${slug}/`;
}
export function absoluteUrl(path: string) {
  return `${SITE_URL}${path}`;
}

const jst = new Intl.DateTimeFormat("ja-JP", {
  timeZone: "Asia/Tokyo",
  year: "numeric",
  month: "numeric",
  day: "numeric",
  hour: "2-digit",
  minute: "2-digit",
});
const jstTime = new Intl.DateTimeFormat("ja-JP", { timeZone: "Asia/Tokyo", hour: "2-digit", minute: "2-digit" });
const jstDay = new Intl.DateTimeFormat("ja-JP", {
  timeZone: "Asia/Tokyo",
  month: "numeric",
  day: "numeric",
  weekday: "short",
});

export const formatDateTime = (iso: string) => jst.format(new Date(iso));
export const formatTime = (iso: string) => jstTime.format(new Date(iso));
export const formatDay = (iso: string) => jstDay.format(new Date(iso));

/** JST の日付キー（YYYY-MM-DD） */
export function jstDateKey(d: Date) {
  return new Intl.DateTimeFormat("sv-SE", { timeZone: "Asia/Tokyo" }).format(d);
}
