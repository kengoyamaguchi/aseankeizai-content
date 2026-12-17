import { createHmac, randomBytes } from "node:crypto";
import type { Article } from "./content";
import { absoluteUrl, articlePath } from "./site";

// X（旧 Twitter）への投稿。X の開発者サイトで作ったアプリの鍵を、Vercel の環境変数に置く（リポジトリには置かない）
//   X_API_KEY / X_API_SECRET             アプリの Consumer Key と Secret
//   X_ACCESS_TOKEN / X_ACCESS_SECRET     投稿するアカウントの Access Token と Secret（読み書きの権限で発行する）
//   投稿の本数の上限（無料枠に収める）は app/api/x-post/route.ts を参照
// 写真は投稿に貼らず、記事の URL を付けて X に OGP（og:image）を読ませ、大きな画像付きのカードで出す

const env = () => ({
  key: process.env.X_API_KEY,
  secret: process.env.X_API_SECRET,
  token: process.env.X_ACCESS_TOKEN,
  tokenSecret: process.env.X_ACCESS_SECRET,
});
export const xEnabled = () => Object.values(env()).every(Boolean);

const pct = (s: string) => encodeURIComponent(s).replace(/[!'()*]/g, (c) => `%${c.charCodeAt(0).toString(16).toUpperCase()}`);

/** OAuth 1.0a の署名つき Authorization ヘッダー（JSON の本文は署名に含めない） */
function oauthHeader(method: string, url: string) {
  const e = env();
  const params: Record<string, string> = {
    oauth_consumer_key: e.key!,
    oauth_nonce: randomBytes(16).toString("hex"),
    oauth_signature_method: "HMAC-SHA1",
    oauth_timestamp: String(Math.floor(Date.now() / 1000)),
    oauth_token: e.token!,
    oauth_version: "1.0",
  };
  const paramStr = Object.keys(params)
    .sort()
    .map((k) => `${pct(k)}=${pct(params[k])}`)
    .join("&");
  const base = [method.toUpperCase(), pct(url), pct(paramStr)].join("&");
  const signature = createHmac("sha1", `${pct(e.secret!)}&${pct(e.tokenSecret!)}`).update(base).digest("base64");
  return (
    "OAuth " +
    Object.entries({ ...params, oauth_signature: signature })
      .map(([k, v]) => `${pct(k)}="${pct(v)}"`)
      .join(", ")
  );
}

export async function postToX(text: string): Promise<string> {
  const url = `${process.env.X_API_BASE ?? "https://api.x.com"}/2/tweets`; // X_API_BASE は手元の試験用
  const res = await fetch(url, {
    method: "POST",
    headers: { authorization: oauthHeader("POST", url), "content-type": "application/json" },
    body: JSON.stringify({ text }),
    cache: "no-store",
  });
  const json = (await res.json().catch(() => ({}))) as { data?: { id: string }; title?: string; detail?: string };
  if (!res.ok || !json.data?.id) throw new Error(`x ${res.status}: ${json.title ?? ""} ${json.detail ?? ""}`.trim());
  return json.data.id;
}

// ---- 投稿文 ----

/** X の文字数の数え方：日本語などは1字=2、半角英数字などは1、URL は長さによらず23 */
function weight(s: string) {
  let n = 0;
  for (const ch of s) {
    const c = ch.codePointAt(0)!;
    const light =
      c <= 0x10ff || (c >= 0x2000 && c <= 0x200d) || (c >= 0x2010 && c <= 0x201f) || (c >= 0x2032 && c <= 0x2037);
    n += light ? 1 : 2;
  }
  return n;
}
const LIMIT = 280;
const URL_WEIGHT = 23;

/** ハッシュタグにできる形へ：記号・空白を除く。数字だけ・短すぎ・長すぎるものは使わない */
function toTag(s: string): string | null {
  const t = s.replace(/[\s・･·\-‐－–—/／&＆.,、。()（）「」『』【】:：'’"”!！?？%％+＋]/g, "");
  if (t.length < 2 || t.length > 15) return null;
  if (/^\d+$/.test(t)) return null;
  if (!/^[\p{L}\p{N}_]+$/u.test(t)) return null;
  return `#${t}`;
}

/**
 * 記事に合うハッシュタグ（最大4つ）：国、分野（「エネルギー・環境」なら「エネルギー」）、記事のタグから2つ。
 * タグは企業名・制度名などを優先し、人名（「・」を含むカタカナ名）や長い語句は使わない
 */
export function hashtags(a: Article): string[] {
  const out: string[] = [];
  const add = (s: string | null | undefined) => {
    const t = s ? toTag(s) : null;
    if (t && !out.some((x) => x.toLowerCase() === t.toLowerCase())) out.push(t);
  };
  add(a.country);
  add(a.category?.split("・")[0]);
  const picked = a.tags
    .filter((t) => t !== a.country && !t.includes("・") && !/\s/.test(t))
    .filter((t) => toTag(t))
    .slice(0, 2);
  picked.forEach(add);
  return out.slice(0, 4);
}

/** 投稿文：【国】見出し、入る分だけリード、ハッシュタグ、記事の URL（UTM 付き） */
export function composePost(a: Article): string {
  const url = `${absoluteUrl(articlePath(a.slug))}?utm_source=x&utm_medium=social&utm_campaign=auto_post`;
  const tags = hashtags(a).join(" ");
  // 見出しに国名が無いときだけ【国】を頭に付ける
  const head = `${a.country && !a.title.includes(a.country) ? `【${a.country}】` : ""}${a.title}`;
  const fixed = weight(head) + 2 + weight(tags) + 1 + URL_WEIGHT; // 改行の分を足す
  let lead = "";
  const room = LIMIT - fixed - 2 - 4; // リードの前の空行と余裕
  if (room > 40) {
    let s = "";
    for (const ch of a.lead) {
      if (weight(s + ch) + 2 > room) break; // 「…」の分を残す
      s += ch;
    }
    lead = s.length < a.lead.length ? `${s}…` : s;
  }
  let text = [head, lead, tags].filter(Boolean).join("\n\n") + `\n${url}`;
  // 見出しが極端に長いときの保険：見出しを詰める
  while (weight(text.replace(url, "")) + URL_WEIGHT > LIMIT && text.length > 0) {
    text = text.replace(head, head.slice(0, -1));
  }
  return text;
}
