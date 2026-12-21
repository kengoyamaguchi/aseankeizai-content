import { createHmac, randomBytes } from "node:crypto";
import type { Article } from "./content";
import { type Episode, excerpt, pagePath, type Work } from "./novels";
import { absoluteUrl, articlePath } from "./site";

// X（旧 Twitter）への投稿。X の開発者サイトで作ったアプリの鍵を、Vercel の環境変数に置く（リポジトリには置かない）
//   X_API_KEY / X_API_SECRET             アプリの Consumer Key と Secret
//   X_ACCESS_TOKEN / X_ACCESS_SECRET     投稿するアカウントの Access Token と Secret（読み書きの権限で発行する）
//
// 投稿の作り方（2026年12月に全面的に見直した）。前の作りは1日15本、見出し＋リード＋ハッシュタグ＋URL を
// 10分おきに流していたが、583本でいいね・返信・リポストがいずれもゼロだった。理由は次の3つと考えて直した。
//   1. 本数が多すぎる。反応の無い投稿を大量に出すと、アカウントごと表示されにくくなる
//   2. 本文に URL があると、X は表示を絞る（読者を X の外に出す投稿のため）
//   3. 見出しの転記だけでは、読んだ人に反応する理由が無い
// そこで、本数を1日3本に減らし、本文は「見出し＋リード（何が起き、なぜ重要か）」で完結させ、
// 記事の URL は本文ではなく自分への返信に置く。ハッシュタグは日本のビジネス層には効かず、
// 広告のように見えるのでやめた。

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

/** 1件投稿して、その投稿の id を返す。replyTo を渡すと、その投稿への返信になる */
export async function postToX(text: string, replyTo?: string): Promise<string> {
  const url = `${process.env.X_API_BASE ?? "https://api.x.com"}/2/tweets`; // X_API_BASE は手元の試験用
  const res = await fetch(url, {
    method: "POST",
    headers: { authorization: oauthHeader("POST", url), "content-type": "application/json" },
    body: JSON.stringify(replyTo ? { text, reply: { in_reply_to_tweet_id: replyTo } } : { text }),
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

/** 「。」で区切った文を、入るところまで足す。文の途中では切らない */
function fitSentences(text: string, room: number): string {
  let out = "";
  for (const s of text.split(/(?<=。)/)) {
    if (!s.trim()) continue;
    if (weight(out + s) > room) break;
    out += s;
  }
  return out;
}

const utm = (path: string, campaign: string) => `${absoluteUrl(path)}?utm_source=x&utm_medium=social&utm_campaign=${campaign}`;

/** 記事の投稿文：【国】見出し＋リード。URL もハッシュタグも入れない */
export function composePost(a: Article): string {
  const head = `${a.country && !a.title.includes(a.country) ? `【${a.country}】` : ""}${a.title}`;
  const room = LIMIT - weight(head) - 2; // 見出しとリードのあいだの空行
  const lead = room > 40 ? fitSentences(a.lead, room) : "";
  return [head, lead].filter(Boolean).join("\n\n");
}

/** 記事の投稿にぶら下げる返信。ここに URL を置く */
export function composeLinkReply(a: Article): string {
  return `記事はこちら。\n${utm(articlePath(a.slug), "auto_post")}`;
}

/** 小説の投稿文：作品名と話、冒頭の抜粋 */
export function composeNovelPost(w: Work, e: Episode): string {
  const head = `『${w.title}』第${e.volume}巻 第${e.episode}話「${e.title}」`;
  const room = LIMIT - weight(head) - 2;
  const body = excerpt(e.pages[0] ?? "", Math.max(0, Math.floor((room - 6) / 2))); // 全角2・「…」の分の余裕
  return [head, body].filter(Boolean).join("\n\n");
}

export function composeNovelReply(w: Work, e: Episode): string {
  return `続きはこちら。全${w.episodes.length}話、無料で読めます。\n${utm(pagePath(w, e), "auto_novel")}`;
}
