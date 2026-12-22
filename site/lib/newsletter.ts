import type { Article } from "@/lib/content";
import { pickableCategories, pickableCountries } from "@/lib/newsletter-options";
import { pipeline, viewsEnabled } from "@/lib/views";
import type { Plan } from "@/lib/mail";

// ニュースレターの購読設定（毎朝／週1回、読みたい国、読みたいカテゴリー）。
// 宛先の一覧と配信停止は Resend の連絡先が持ち、購読設定は Upstash Redis の nl:sub に持つ
// （Resend の一覧取得では連絡先ごとの設定が返らず、配信のたびに1人ずつ取り直すと遅すぎるため）。
//   nl:sub  … ハッシュ。キーはメールアドレス（小文字）、値は {"p":"daily","c":["vietnam"],"g":["finance"]}
// 国やカテゴリーが空なら「すべて」。

export type Prefs = { plan: Plan; countries: string[]; categories: string[] };

const KEY = "nl:sub";


const countrySlugs = new Set(pickableCountries.map((c) => c.slug));
const categorySlugs = new Set(pickableCategories.map((c) => c.slug));

/** 画面やトークンから来た値を、知っている slug だけに絞る。全部選んだときは「すべて」（空）にそろえる */
export function normalizePrefs(input: { plan?: unknown; countries?: unknown; categories?: unknown }): Prefs {
  const plan: Plan = input.plan === "weekly" ? "weekly" : "daily";
  const pick = (v: unknown, allowed: Set<string>) => {
    const list = [...new Set((Array.isArray(v) ? v : []).filter((x): x is string => typeof x === "string" && allowed.has(x)))];
    return list.length === allowed.size ? [] : list.sort();
  };
  return { plan, countries: pick(input.countries, countrySlugs), categories: pick(input.categories, categorySlugs) };
}

export const prefsStoreReady = () => viewsEnabled;

export async function savePrefs(email: string, prefs: Prefs) {
  const value = JSON.stringify({ p: prefs.plan, c: prefs.countries, g: prefs.categories });
  const [res] = await pipeline([["HSET", KEY, email.toLowerCase(), value]]);
  if (res?.error) throw new Error(`nl:sub ${res.error}`);
}

export async function removePrefs(email: string) {
  await pipeline([["HDEL", KEY, email.toLowerCase()]]);
}

/** 宛先ごとの購読設定。設定の無い人（配信を止めた人、小説だけの読者）は入らない */
export async function loadPrefs(emails: string[]): Promise<Map<string, Prefs>> {
  const out = new Map<string, Prefs>();
  for (let i = 0; i < emails.length; i += 500) {
    const chunk = emails.slice(i, i + 500).map((e) => e.toLowerCase());
    const [res] = await pipeline([["HMGET", KEY, ...chunk]]);
    const values = (res?.result ?? []) as (string | null)[];
    chunk.forEach((email, j) => {
      const v = values[j];
      if (!v) return;
      try {
        const o = JSON.parse(v);
        out.set(email, normalizePrefs({ plan: o.p, countries: o.c, categories: o.g }));
      } catch {
        /* 壊れた値は飛ばす */
      }
    });
  }
  return out;
}

/** 購読者の人数（設定のある人。Resend 側で配信停止になった人を含むことがある） */
export async function countPrefs(): Promise<number> {
  const [res] = await pipeline([["HLEN", KEY]]);
  return Number(res?.result ?? 0);
}

const countryNameBySlug = new Map(pickableCountries.map((c) => [c.slug, c.name]));
const categoryNameBySlug = new Map(pickableCategories.map((c) => [c.slug, c.name]));

/** 購読設定に合う記事だけを残す */
export function filterArticles(articles: Article[], prefs: Prefs) {
  const cs = new Set(prefs.countries.map((s) => countryNameBySlug.get(s)));
  const gs = new Set(prefs.categories.map((s) => categoryNameBySlug.get(s)));
  return articles.filter(
    (a) => (cs.size === 0 || (a.country && cs.has(a.country))) && (gs.size === 0 || (a.category && gs.has(a.category))),
  );
}

/** メールの末尾に出す「いまの設定」 */
export function describePrefs(prefs: Prefs) {
  const c = prefs.countries.length ? prefs.countries.map((s) => countryNameBySlug.get(s)).join("・") : "6か国すべて";
  const g = prefs.categories.length ? prefs.categories.map((s) => categoryNameBySlug.get(s)).join("・") : "すべてのカテゴリー";
  return `${prefs.plan === "daily" ? "毎朝" : "週1回（月曜の朝）"}／${c}／${g}`;
}

export const prefsKey = (p: Prefs) => `${p.plan}|${p.countries.join(",")}|${p.categories.join(",")}`;
