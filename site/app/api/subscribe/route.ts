import { NextResponse } from "next/server";
import { fromAddress, isEmail, makeToken, resend, segmentId } from "@/lib/mail";
import { describePrefs, normalizePrefs, prefsStoreReady } from "@/lib/newsletter";
import { SITE_NAME, SITE_URL } from "@/lib/site";

/** 購読の申し込み。ここでは登録せず、確認メールを送るだけ（二重の確認） */
export async function POST(request: Request) {
  const body = await request.json().catch(() => ({}));
  // 人には見えない欄に入力があれば、ロボットとみなして成功のふりをする
  if (body.website) return NextResponse.json({ ok: true });
  if (!isEmail(body.email)) return NextResponse.json({ error: "メールアドレスの形が正しくありません。" }, { status: 400 });
  const prefs = normalizePrefs(body);
  if (!prefsStoreReady() || !(await segmentId())) return NextResponse.json({ error: "現在、登録を受け付けていません。" }, { status: 503 });

  const link = `${SITE_URL}/api/subscribe/confirm/?token=${makeToken(body.email, prefs)}`;
  const { error } = await resend().emails.send({
    from: fromAddress(),
    to: body.email,
    subject: `【${SITE_NAME}】メール配信の登録確認`,
    text: `${SITE_NAME}の新着メールへの登録を受け付けました。\n\n配信の設定：${describePrefs(prefs)}\n\n次のリンクを開くと登録が完了します（48時間有効）。\n${link}\n\n既に登録している場合は、この設定に変わります。\n\nお心当たりが無い場合は、このメールを破棄してください。登録はされません。`,
  });
  if (error) {
    console.error("subscribe: send failed", error.name);
    return NextResponse.json({ error: "確認メールを送れませんでした。時間をおいてお試しください。" }, { status: 502 });
  }
  return NextResponse.json({ ok: true });
}
