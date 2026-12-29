import { NextResponse } from "next/server";
import { readToken, resend, segmentId, topicId } from "@/lib/mail";
import { countPrefs, describePrefs, loadPrefs, savePrefs } from "@/lib/newsletter";
import { SITE_URL } from "@/lib/site";
import { notifySignup } from "@/lib/slack";

/**
 * 確認メールのリンク。署名と期限を確かめてから Resend に登録し（購読者の Segment に入れる）、
 * 毎朝／週1回・国・カテゴリーの設定を保存する。既に登録済みの人は、この設定に置き換える
 */
export async function GET(request: Request) {
  const token = new URL(request.url).searchParams.get("token") ?? "";
  const data = readToken(token);
  if (!data) return NextResponse.redirect(`${SITE_URL}/newsletter/?status=expired`, 303);
  const { email, prefs } = data;

  const segment = await segmentId();
  if (!segment) return NextResponse.redirect(`${SITE_URL}/newsletter/?status=error`, 303);
  // Topic は Resend の画面で毎朝／週1回の内訳を見るためのもの。配信先は保存した設定で決める
  const [daily, weekly] = await Promise.all([topicId("daily"), topicId("weekly")]);
  const topics = [
    ...(daily ? [{ id: daily, subscription: prefs.plan === "daily" ? ("opt_in" as const) : ("opt_out" as const) }] : []),
    ...(weekly ? [{ id: weekly, subscription: prefs.plan === "weekly" ? ("opt_in" as const) : ("opt_out" as const) }] : []),
  ];

  const client = resend();
  const created = await client.contacts.create({ email, unsubscribed: false, segments: [{ id: segment }], topics });
  if (created.error) {
    // 既に連絡先がある（以前に配信を止めた人、小説の読者など）なら、配信を再開して設定を置き換える
    const updated = await client.contacts.update({ email, unsubscribed: false });
    const added = await client.contacts.segments.add({ email, segmentId: segment });
    const t = topics.length ? await client.contacts.topics.update({ email, topics }) : { error: null };
    if (updated.error) {
      console.error("confirm: contact failed", created.error.name, updated.error.message, t.error?.message, added.error?.message);
      return NextResponse.redirect(`${SITE_URL}/newsletter/?status=error`, 303);
    }
  }
  try {
    // 設定の変更や、リンクの押し直しでは通知しない（まだ設定の無い人だけが新しい登録）
    const isNew = !(await loadPrefs([email])).has(email.toLowerCase());
    await savePrefs(email, prefs);
    if (isNew) notifySignup({ kind: "ニュースレターの登録", email, detail: describePrefs(prefs), total: countPrefs });
  } catch (e) {
    console.error("confirm: save prefs failed", (e as Error).message);
    return NextResponse.redirect(`${SITE_URL}/newsletter/?status=error`, 303);
  }
  return NextResponse.redirect(`${SITE_URL}/newsletter/?status=done`, 303);
}
