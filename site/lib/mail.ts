import { createHmac, timingSafeEqual } from "node:crypto";
import { Resend } from "resend";

// 環境変数（Vercel に置く。リポジトリには置かない）
//   RESEND_API_KEY          Resend の API キー
//   NEWSLETTER_FROM         送信元。例「東南アジア経済新聞 <news@aseankeizai.jp>」（Resend でドメイン認証が要る）
//   RESEND_SEGMENT_DAILY    （任意）毎朝のまとめを受け取る人の Segment ID。無ければ名前で探し、無ければ作る
//   RESEND_SEGMENT_WEEKLY   （任意）週1回（月曜）のまとめの Segment ID。同上
//   SUBSCRIBE_SECRET        （任意）確認リンクの署名に使う文字列。無ければ RESEND_API_KEY から作る
//   SENDER_ADDRESS          （任意）特定電子メール法で必要な送信者の住所。無ければ運営者情報の所在地
export type Plan = "daily" | "weekly";

export function resend() {
  const key = process.env.RESEND_API_KEY;
  if (!key) throw new Error("RESEND_API_KEY が設定されていません");
  return new Resend(key);
}

const SEGMENT_NAME: Record<Plan, string> = { daily: "東南アジア経済新聞 毎朝のまとめ", weekly: "東南アジア経済新聞 週間まとめ" };
const segmentCache: Partial<Record<Plan, string>> = {};

/** 配信先の Segment ID。環境変数が無ければ Resend の中を名前で探し、無ければ作る（一度見つけたら覚えておく） */
export async function segmentId(plan: Plan): Promise<string | undefined> {
  const fromEnv = plan === "daily" ? process.env.RESEND_SEGMENT_DAILY : process.env.RESEND_SEGMENT_WEEKLY;
  if (fromEnv) return fromEnv;
  if (segmentCache[plan]) return segmentCache[plan];
  if (!process.env.RESEND_API_KEY) return undefined;
  const client = resend();
  const list = await client.segments.list();
  if (list.error) {
    console.error("segment: list failed", list.error.name, list.error.message);
    return undefined;
  }
  let id = list.data?.data.find((s) => s.name === SEGMENT_NAME[plan])?.id;
  if (!id) {
    const created = await client.segments.create({ name: SEGMENT_NAME[plan] });
    if (created.error) {
      console.error("segment: create failed", created.error.name, created.error.message);
      return undefined;
    }
    id = created.data?.id;
  }
  if (id) segmentCache[plan] = id;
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

export function makeToken(email: string, plan: Plan, ttlHours = 48) {
  const payload = Buffer.from(JSON.stringify({ e: email.toLowerCase(), p: plan, x: Date.now() + ttlHours * 3600_000 })).toString("base64url");
  return `${payload}.${sign(payload)}`;
}

export function readToken(token: string): { email: string; plan: Plan } | null {
  const [payload, sig] = token.split(".");
  if (!payload || !sig) return null;
  const expected = Buffer.from(sign(payload));
  const given = Buffer.from(sig);
  if (expected.length !== given.length || !timingSafeEqual(expected, given)) return null;
  const { e, p, x } = JSON.parse(Buffer.from(payload, "base64url").toString());
  if (typeof x !== "number" || x < Date.now() || !isEmail(e) || (p !== "daily" && p !== "weekly")) return null;
  return { email: e, plan: p };
}

export const escapeHtml = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
