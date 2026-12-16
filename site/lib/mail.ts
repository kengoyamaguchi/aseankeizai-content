import { createHmac, timingSafeEqual } from "node:crypto";
import { Resend } from "resend";

// 環境変数（Vercel に置く。リポジトリには置かない）
//   RESEND_API_KEY          Resend の API キー
//   NEWSLETTER_FROM         送信元。例「東南アジア経済新聞 <news@aseankeizai.jp>」（Resend でドメイン認証が要る）
//   RESEND_SEGMENT_DAILY    毎朝のまとめを受け取る人の Segment ID
//   RESEND_SEGMENT_WEEKLY   週1回（月曜）のまとめを受け取る人の Segment ID（旧サイトの購読者はこちら）
//   SUBSCRIBE_SECRET        確認リンクの署名に使う、32文字以上のランダムな文字列
//   SENDER_ADDRESS          特定電子メール法で必要な送信者の住所（メールの末尾に出す）
export type Plan = "daily" | "weekly";

export function resend() {
  const key = process.env.RESEND_API_KEY;
  if (!key) throw new Error("RESEND_API_KEY が設定されていません");
  return new Resend(key);
}

export function segmentId(plan: Plan) {
  return plan === "daily" ? process.env.RESEND_SEGMENT_DAILY : process.env.RESEND_SEGMENT_WEEKLY;
}

export const fromAddress = () => process.env.NEWSLETTER_FROM ?? "東南アジア経済新聞 <news@aseankeizai.jp>";

export const isEmail = (s: unknown): s is string =>
  typeof s === "string" && s.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s);

// 確認リンクのトークン：メールアドレス・購読の種類・期限を署名する（データベースは持たない）
function sign(payload: string) {
  const secret = process.env.SUBSCRIBE_SECRET;
  if (!secret || secret.length < 32) throw new Error("SUBSCRIBE_SECRET が設定されていません");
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
