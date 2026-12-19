// 小説（/novel/）の読み込み。データは scripts/prepare-content.mjs がリポジトリ直下の novels/ から作る。
// 本文はサーバーだけで読む。登録が要るページの本文は、ページの HTML には入れず /api/novel/page/ から渡す。
import data from "@/generated/novels.json";
import { publishedArticles, type Article } from "@/lib/content";

export type Character = { name: string; kana?: string; note: string };
/** 登録の位置。step 1 はメール登録、2 は3つの質問。file の話の page ページ目から先にかかる */
export type Gate = { step: 1 | 2; file: string; page: number; hook: string; button: string };
export type Episode = {
  file: string;
  volume: number;
  volumeTitle: string;
  episode: number;
  title: string;
  chars: number;
  images: string[];
  places: string[];
  pages: string[];
};
/** 巻のあらすじ（目次に出す）と、その巻の前までのあらすじ（第2巻以降の第1話の頭に出す） */
export type VolumeInfo = { volume: number; synopsis: string; recap?: string };
export type Work = {
  slug: string;
  title: string;
  titleKana?: string;
  catch: string;
  synopsis: string[];
  characters: Character[];
  cover?: string;
  thumb?: string;
  banner?: string;
  fiction: string;
  sponsor?: { name: string; url?: string };
  gates: Gate[];
  volumes?: VolumeInfo[];
  episodes: Episode[];
};

export const works = (data as unknown as { works: Work[] }).works;
export const workBySlug = (slug: string) => works.find((w) => w.slug === slug);
export const episodeOf = (w: Work, file: string) => w.episodes.find((e) => e.file === file);

/** 「第1巻 第10話」 */
export const episodeLabel = (e: Episode) => `第${e.volume}巻 第${e.episode}話`;
export const novelPath = (w: Work) => `/novel/${w.slug}/`;
export const pagePath = (w: Work, e: Episode, page = 1) =>
  page <= 1 ? `/novel/${w.slug}/${e.file}/` : `/novel/${w.slug}/${e.file}/${page}/`;

/** 作品の中での位置（話の並び × ページ）。登録の判定に使う */
const position = (w: Work, file: string, page: number) => w.episodes.findIndex((e) => e.file === file) * 1000 + page;

/** そのページに要る登録（0 = 要らない、1 = メール登録、2 = 3つの質問まで） */
export function requiredStep(w: Work, e: Episode, page: number): 0 | 1 | 2 {
  const at = position(w, e.file, page);
  let step: 0 | 1 | 2 = 0;
  for (const g of w.gates) if (at >= position(w, g.file, g.page) && g.step > step) step = g.step;
  return step;
}
/** そのページがちょうど登録の位置なら、その Gate */
export const gateAt = (w: Work, e: Episode, page: number) => w.gates.find((g) => g.file === e.file && g.page === page);
/** 登録しなくても最後のページまで読める話 */
export const freeEpisodes = (w: Work) => w.episodes.filter((e) => requiredStep(w, e, e.pages.length) === 0);

/** 次のページ（話の最後なら次の話の1ページ目、作品の最後なら null） */
export function nextPage(w: Work, e: Episode, page: number): { e: Episode; page: number } | null {
  if (page < e.pages.length) return { e, page: page + 1 };
  const i = w.episodes.indexOf(e);
  return i + 1 < w.episodes.length ? { e: w.episodes[i + 1], page: 1 } : null;
}
export function prevPage(w: Work, e: Episode, page: number): { e: Episode; page: number } | null {
  if (page > 1) return { e, page: page - 1 };
  const i = w.episodes.indexOf(e);
  return i > 0 ? { e: w.episodes[i - 1], page: w.episodes[i - 1].pages.length } : null;
}

/** 巻ごとにまとめる（あらすじがあれば添える） */
export function volumes(w: Work) {
  const out: { volume: number; title: string; synopsis?: string; recap?: string; episodes: Episode[] }[] = [];
  for (const e of w.episodes) {
    let v = out.find((x) => x.volume === e.volume);
    if (!v) {
      const info = w.volumes?.find((x) => x.volume === e.volume);
      v = { volume: e.volume, title: e.volumeTitle, synopsis: info?.synopsis, recap: info?.recap, episodes: [] };
      out.push(v);
    }
    v.episodes.push(e);
  }
  return out;
}

/** 本文の書き出し（説明文・共有用）。タグを外して n 字 */
export function excerpt(html: string, n = 110) {
  const text = html
    .replace(/<h[12][^>]*>.*?<\/h[12]>/g, "")
    .replace(/<[^>]+>/g, "")
    .replace(/\s+/g, "")
    .replace(/＊/g, "");
  return text.length > n ? `${text.slice(0, n)}…` : text;
}

// 「この話の舞台をニュースで読む」の国。話の中で最後に出てくる場所（h2）で決める
const PLACE_COUNTRY: [RegExp, string][] = [
  [/シンガポール/, "シンガポール"],
  [/ジャカルタ|チカラン|タンゲラン|カラワン|スラバヤ|インドネシア|バンドン/, "インドネシア"],
  [/ハノイ|ハイフォン|ホーチミン|ベトナム/, "ベトナム"],
  [/バンコク|タイ/, "タイ"],
  [/マニラ|フィリピン/, "フィリピン"],
  [/クアラルンプール|マレーシア/, "マレーシア"],
];
export function episodeCountry(e: Episode): string {
  for (const place of [...e.places].reverse()) {
    for (const [re, country] of PLACE_COUNTRY) if (re.test(place)) return country;
  }
  return e.volume === 1 ? "シンガポール" : "インドネシア";
}
/** その国の新しい記事 n 本 */
export function relatedNews(e: Episode, n = 3): { country: string; articles: Article[] } {
  const country = episodeCountry(e);
  return { country, articles: publishedArticles().filter((a) => a.country === country).slice(0, n) };
}
