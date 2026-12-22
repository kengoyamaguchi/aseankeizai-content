import { createHmac, timingSafeEqual } from "node:crypto";
import { Resend } from "resend";
import { normalizePrefs, type Prefs } from "@/lib/newsletter";

// 環境変数（Vercel に置く。リポジトリには置かない）
//   RESEND_API_KEY          Resend の API キー
//   NEWSLETTER_FROM         送信元。例「東南アジア経済新聞 <news@aseankeizai.jp>」（Resend でドメイン認証が要る）
//   RESEND_SEGMENT          （任意）購読者の Segment ID。無ければ名前で探し、無ければ作る
//   SUBSCRIBE_SECRET        （任意）確認リンクの署名に使う文字列。無ければ RESEND_API_KEY から作る
//   SENDER_ADDRESS          （任意）特定電子メール法で必要な送信者の住所。無ければ運営者情報の所在地
export type Plan = "daily" | "weekly";

export function resend() {
  const key = process.env.RESEND_API_KEY;
  if (!key) throw new Error("RESEND_API_KEY が設定されていません");
  return new Resend(key);
}

// 購読者は Resend の Segment 1つにまとめ、毎朝／週1回は Topic（配信の種類）で分ける。
// Resend の料金プランでは Segment の数に上限があるため（今のプランは3つまで）、1つしか使わない
const SEGMENT_NAME = "東南アジア経済新聞 購読者";
const TOPIC: Record<Plan, { name: string; description: string }> = {
  daily: { name: "毎朝のまとめ", description: "東南アジア経済新聞の前日の新着を、毎朝7時にまとめてお届けします" },
  weekly: { name: "週間まとめ", description: "東南アジア経済新聞の1週間の主な記事を、毎週月曜の朝にお届けします" },
};
const cache: { segment?: string; topics: Partial<Record<Plan, string>> } = { topics: {} };

/** 購読者の Segment ID。環境変数 RESEND_SEGMENT が無ければ名前で探し、無ければ作る（一度見つけたら覚えておく） */
export async function segmentId(): Promise<string | undefined> {
  if (process.env.RESEND_SEGMENT) return process.env.RESEND_SEGMENT;
  if (cache.segment) return cache.segment;
  if (!process.env.RESEND_API_KEY) return undefined;
  const client = resend();
  const list = await client.segments.list();
  if (list.error) {
    console.error("segment: list failed", list.error.name, list.error.message);
    return undefined;
  }
  let id = list.data?.data.find((s) => s.name === SEGMENT_NAME)?.id;
  if (!id) {
    const created = await client.segments.create({ name: SEGMENT_NAME });
    if (created.error) {
      console.error("segment: create failed", created.error.name, created.error.message);
      return undefined;
    }
    id = created.data?.id;
  }
  cache.segment = id;
  return id;
}

/** 毎朝／週1回の Topic ID。名前で探し、無ければ作る。既定は「受け取らない」で、登録した人だけが受け取る */
export async function topicId(plan: Plan): Promise<string | undefined> {
  if (cache.topics[plan]) return cache.topics[plan];
  if (!process.env.RESEND_API_KEY) return undefined;
  const client = resend();
  const list = await client.topics.list();
  if (list.error) {
    console.error("topic: list failed", list.error.name, list.error.message);
    return undefined;
  }
  let id = list.data?.data.find((t) => t.name === TOPIC[plan].name)?.id;
  if (!id) {
    const created = await client.topics.create({ ...TOPIC[plan], defaultSubscription: "opt_out" });
    if (created.error) {
      console.error("topic: create failed", created.error.name, created.error.message);
      return undefined;
    }
    id = created.data?.id;
  }
  cache.topics[plan] = id;
  return id;
}

/** 特定電子メール法の表示に使う住所（運営者情報と同じ） */
export const senderAddress = () => process.env.SENDER_ADDRESS ?? "東京都渋谷区千駄ヶ谷5-16-16";

export const fromAddress = () => process.env.NEWSLETTER_FROM ?? "東南アジア経済新聞 <news@aseankeizai.jp>";

export const isEmail = (s: unknown): s is string =>
  typeof s === "string" && s.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s);

// 確認リンクのトークン：メールアドレス・購読の種類・期限を署名する（データベースは持たない）
function sign(payload: string) {
  // 専用の文字列が無ければ、サーバーだけが知っている Resend のキーから作る（キーを替えると、未確認のリンクは無効になる）
  const secret =
    process.env.SUBSCRIBE_SECRET ??
    (process.env.RESEND_API_KEY ? createHmac("sha256", "aseankeizai-subscribe").update(process.env.RESEND_API_KEY).digest("hex") : "");
  if (secret.length < 32) throw new Error("確認リンクの署名に使う文字列がありません");
  return createHmac("sha256", secret).update(payload).digest("base64url");
}

export function makeToken(email: string, prefs: Prefs, ttlHours = 48) {
  const payload = Buffer.from(
    JSON.stringify({ e: email.toLowerCase(), p: prefs.plan, c: prefs.countries, g: prefs.categories, x: Date.now() + ttlHours * 3600_000 }),
  ).toString("base64url");
  return `${payload}.${sign(payload)}`;
}

function readSigned(token: string): Record<string, unknown> | null {
  const [payload, sig] = token.split(".");
  if (!payload || !sig) return null;
  const expected = Buffer.from(sign(payload));
  const given = Buffer.from(sig);
  if (expected.length !== given.length || !timingSafeEqual(expected, given)) return null;
  try {
    return JSON.parse(Buffer.from(payload, "base64url").toString());
  } catch {
    return null;
  }
}

export function readToken(token: string): { email: string; prefs: Prefs } | null {
  const o = readSigned(token);
  if (!o || typeof o.x !== "number" || o.x < Date.now() || !isEmail(o.e) || o.u) return null;
  return { email: o.e, prefs: normalizePrefs({ plan: o.p, countries: o.c, categories: o.g }) };
}

/** 配信停止のリンク用。期限は付けない（古いメールからでも止められるように） */
export function makeUnsubscribeToken(email: string) {
  const payload = Buffer.from(JSON.stringify({ e: email.toLowerCase(), u: 1 })).toString("base64url");
  return `${payload}.${sign(payload)}`;
}

export function readUnsubscribeToken(token: string): string | null {
  const o = readSigned(token);
  return o && o.u === 1 && isEmail(o.e) ? o.e : null;
}

export const escapeHtml = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
