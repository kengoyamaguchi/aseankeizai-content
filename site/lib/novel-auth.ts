import { createHmac, timingSafeEqual } from "node:crypto";
import { isEmail, resend, segmentId, topicId } from "@/lib/mail";
import { loadPrefs, normalizePrefs, prefsStoreReady, savePrefs } from "@/lib/newsletter";
import { CONSENT_VERSION, type Newsletter } from "@/lib/novel-profile";
import { notifySignup } from "@/lib/slack";

// 小説の読者の登録。データベースは持たない。
//  - ログインは署名つきの Cookie（novel_reader）。中身はメールアドレス・済んだステップ・期限
//  - 読者の情報は Resend の連絡先に置く（購読者と同じ Segment。小説のお知らせは Topic、回答は連絡先のプロパティ）
// 署名の鍵は NOVEL_SECRET。無ければ SUBSCRIBE_SECRET、それも無ければ RESEND_API_KEY から作る（mail.ts と同じ考え方）

export const READER_COOKIE = "novel_reader";
export const READER_MAX_AGE = 365 * 24 * 3600; // 1年
const LINK_TTL_HOURS = 24;

function secret() {
  const s =
    process.env.NOVEL_SECRET ??
    process.env.SUBSCRIBE_SECRET ??
    (process.env.RESEND_API_KEY ? createHmac("sha256", "aseankeizai-novel").update(process.env.RESEND_API_KEY).digest("hex") : "");
  if (s.length >= 32) return s;
  // 手元の試験だけは固定の鍵で動かす。本番で鍵が無ければ止める
  if (process.env.NODE_ENV !== "production") return "local-development-only-novel-secret-0000";
  throw new Error("小説の登録の署名に使う文字列がありません（NOVEL_SECRET）");
}

function seal(kind: string, data: object) {
  const payload = Buffer.from(JSON.stringify({ k: kind, ...data })).toString("base64url");
  const sig = createHmac("sha256", secret()).update(payload).digest("base64url");
  return `${payload}.${sig}`;
}
function open<T>(kind: string, token: string | undefined): T | null {
  if (!token) return null;
  const [payload, sig] = token.split(".");
  if (!payload || !sig) return null;
  const expected = Buffer.from(createHmac("sha256", secret()).update(payload).digest("base64url"));
  const given = Buffer.from(sig);
  if (expected.length !== given.length || !timingSafeEqual(expected, given)) return null;
  try {
    const data = JSON.parse(Buffer.from(payload, "base64url").toString());
    if (data.k !== kind || typeof data.x !== "number" || data.x < Date.now()) return null;
    return data as T;
  } catch {
    return null;
  }
}

/** 読み終えてよい範囲。1 = メール登録まで、2 = 3つの質問まで */
export type Reader = { email: string; step: 1 | 2 };

export function readerCookie(reader: Reader) {
  return seal("reader", { e: reader.email, s: reader.step, x: Date.now() + READER_MAX_AGE * 1000 });
}
export function readReader(token: string | undefined): Reader | null {
  const d = open<{ e: string; s: number }>("reader", token);
  if (!d || !isEmail(d.e) || (d.s !== 1 && d.s !== 2)) return null;
  return { email: d.e, step: d.s };
}
export const cookieOptions = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "lax" as const,
  path: "/",
  maxAge: READER_MAX_AGE,
};

/** 戻り先は /novel/ の中だけ（よそのサイトへ飛ばさない） */
export function safeReturn(path: unknown): string {
  return typeof path === "string" && /^\/novel\/[a-z0-9-]+\/[0-9]-[0-9]{2}\/(?:[0-9]+\/)?$/.test(path) ? path : "/novel/";
}

export type LoginLink = { email: string; newsletter: Newsletter; returnTo: string; page: string };
export function loginToken(l: LoginLink) {
  return seal("login", { e: l.email.toLowerCase(), n: l.newsletter, r: l.returnTo, p: l.page, x: Date.now() + LINK_TTL_HOURS * 3600_000 });
}
export function readLoginToken(token: string | undefined): LoginLink | null {
  const d = open<{ e: string; n: string; r: string; p: string }>("login", token);
  if (!d || !isEmail(d.e)) return null;
  const newsletter: Newsletter = d.n === "daily" || d.n === "weekly" ? d.n : "none";
  return { email: d.e, newsletter, returnTo: safeReturn(d.r), page: String(d.p ?? "") };
}

// ---- Resend ----
// Resend の API は1秒に数回までしか呼べない（超えると rate_limit_exceeded）。
// 登録の処理は呼び出しが続くので、間を空けて呼び、断られたら少し待って呼び直す。
// また、Resend への記録に失敗しても、メールのリンクを押した人（アドレスの持ち主だと確かめられた人）には続きを読ませる。

const NOVEL_TOPIC = { name: "小説の新作のお知らせ", description: "東南アジア経済新聞の小説の新しい作品や話の公開をお知らせします" };
// 連絡先のプロパティ（Resend では先に作っておく必要がある）。すべて文字列
export const PROPS = [
  "novel_consent_at", // 同意した日時（ISO）
  "novel_consent_page", // 同意した画面（URL のパス）
  "novel_consent_version", // 表示していた文言の版
  "novel_newsletter", // none / daily / weekly（登録のときに選んだもの）
  "novel_problems", // 困りごと（「、」区切り）
  "novel_industry",
  "novel_role",
  "novel_profile_at", // 3つの質問に答えた日時
] as const;
const cache: { topic?: string; props?: boolean } = {};

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));
let lastCall = 0;
type ApiResult<T> = { data: T | null; error: { name: string; message: string } | null };
/** Resend の呼び出し。前の呼び出しから 550ms 空け、回数の上限で断られたら1秒待って2回まで呼び直す */
async function api<T>(label: string, fn: () => Promise<ApiResult<T>>): Promise<ApiResult<T>> {
  for (let attempt = 0; ; attempt++) {
    const wait = lastCall + 550 - Date.now();
    if (wait > 0) await sleep(wait);
    lastCall = Date.now();
    const res = await fn();
    if (!res.error) return res;
    const limited = res.error.name === "rate_limit_exceeded" || /rate limit|too many/i.test(res.error.message);
    if (!limited || attempt >= 2) {
      console.error(`novel ${label}:`, res.error.name, res.error.message);
      return res;
    }
    await sleep(1000);
  }
}

async function novelTopicId(): Promise<string | undefined> {
  if (cache.topic) return cache.topic;
  const client = resend();
  const list = await api("topics.list", () => client.topics.list());
  let id = list.data?.data.find((t) => t.name === NOVEL_TOPIC.name)?.id;
  if (!id && !list.error) {
    const created = await api("topics.create", () => client.topics.create({ ...NOVEL_TOPIC, defaultSubscription: "opt_out" }));
    id = created.data?.id;
  }
  cache.topic = id;
  return id;
}

async function ensureProperties(): Promise<boolean> {
  if (cache.props) return true;
  const client = resend();
  const list = await api("contactProperties.list", () => client.contactProperties.list());
  if (list.error) return false;
  const have = new Set((list.data?.data ?? []).map((p) => p.key));
  let ok = true;
  for (const key of PROPS) {
    if (have.has(key)) continue;
    const created = await api(`contactProperties.create ${key}`, () => client.contactProperties.create({ key, type: "string" }));
    if (created.error) ok = false;
  }
  cache.props = ok;
  return ok;
}

/** 登録が使えるか（Resend の設定があるか） */
export const canRegister = () => Boolean(process.env.RESEND_API_KEY);

/**
 * ログイン用リンクを押したときに呼ぶ。連絡先を作り（あれば更新し）、小説のお知らせを「受け取る」にする。
 * ニュースレターを選んでいれば、その配信も「受け取る」にする。既に3つの質問に答えている人なら step 2 を返す。
 * 記録の一部に失敗しても読ませる（失敗はログに残す）
 */
export async function registerReader(l: LoginLink): Promise<{ ok: boolean; step: 1 | 2 }> {
  const client = resend();
  const segment = await segmentId();
  const topic = await novelTopicId();
  const props = await ensureProperties();
  const topics: { id: string; subscription: "opt_in" }[] = topic ? [{ id: topic, subscription: "opt_in" }] : [];
  if (l.newsletter !== "none") {
    const nl = await topicId(l.newsletter);
    if (nl) topics.push({ id: nl, subscription: "opt_in" });
    // 配信の設定（国・カテゴリーは「すべて」）。既に購読している人の国・カテゴリーの選択は残す
    if (prefsStoreReady()) {
      try {
        const had = (await loadPrefs([l.email])).get(l.email.toLowerCase());
        await savePrefs(l.email, normalizePrefs({ plan: l.newsletter, countries: had?.countries, categories: had?.categories }));
      } catch (e) {
        console.error("novel: save newsletter prefs failed", (e as Error).message);
      }
    }
  }
  const consent = {
    novel_consent_at: new Date().toISOString(),
    novel_consent_page: l.page.slice(0, 200),
    novel_consent_version: CONSENT_VERSION,
    novel_newsletter: l.newsletter,
  };

  const existing = await api("contacts.get", () => client.contacts.get({ email: l.email }));
  const had = existing.data;
  const prop = (k: string) => {
    const v = had?.properties?.[k]?.value;
    return v === undefined || v === null || v === "" ? undefined : String(v);
  };

  // 小説に初めて登録した人だけを Slack に知らせる（ログイン用リンクの押し直しでは知らせない）。
  // 連絡先を読めなかったとき（見つからない以外の失敗）は、新しい人か分からないので知らせない
  const lookupFailed = Boolean(existing.error) && existing.error?.name !== "not_found";
  if (!lookupFailed && !prop("novel_consent_at")) {
    const nl = { none: "ニュースレターは受け取らない", daily: "ニュースレターも登録（毎朝）", weekly: "ニュースレターも登録（週1回）" }[l.newsletter];
    notifySignup({ kind: "小説『海峡商人』の読者登録", email: l.email, detail: nl });
  }

  if (!had) {
    const base = { email: l.email, unsubscribed: false, ...(segment ? { segments: [{ id: segment }] } : {}), ...(topics.length ? { topics } : {}) };
    let created = await api("contacts.create", () => client.contacts.create(props ? { ...base, properties: consent } : base));
    // プロパティや Topic が原因で断られたときは、メールアドレスだけで作り直し、残りはあとから足す
    if (created.error) created = await api("contacts.create (plain)", () => client.contacts.create({ email: l.email, unsubscribed: false }));
    if (created.error) return { ok: true, step: 1 };
    if (props) await api("contacts.update consent", () => client.contacts.update({ email: l.email, properties: consent }));
    if (segment) await api("segments.add", () => client.contacts.segments.add({ email: l.email, segmentId: segment }));
    if (topics.length) await api("topics.update", () => client.contacts.topics.update({ email: l.email, topics }));
    return { ok: true, step: 1 };
  }

  // 既にいる人（ニュースレターの購読者や、別の端末で登録した人）。同意の記録は最初のものを残す
  const first = prop("novel_consent_at");
  await api("contacts.update", () =>
    client.contacts.update({
      email: l.email,
      unsubscribed: false,
      ...(props
        ? { properties: first ? { novel_newsletter: l.newsletter === "none" ? (prop("novel_newsletter") ?? "none") : l.newsletter } : consent }
        : {}),
    }),
  );
  if (segment) await api("segments.add", () => client.contacts.segments.add({ email: l.email, segmentId: segment }));
  if (topics.length) await api("topics.update", () => client.contacts.topics.update({ email: l.email, topics }));
  return { ok: true, step: prop("novel_profile_at") ? 2 : 1 };
}

/** 3つの質問の回答を連絡先に残す */
export async function saveProfile(email: string, p: { problems: string[]; industry: string; role: string }) {
  if (!(await ensureProperties())) return false;
  const { error } = await api("contacts.update profile", () =>
    resend().contacts.update({
      email,
      properties: {
        novel_problems: p.problems.join("、"),
        novel_industry: p.industry,
        novel_role: p.role,
        novel_profile_at: new Date().toISOString(),
      },
    }),
  );
  return !error;
}
