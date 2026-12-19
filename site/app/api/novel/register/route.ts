import { NextResponse } from "next/server";
import { escapeHtml, fromAddress, isEmail, resend, senderAddress } from "@/lib/mail";
import { canRegister, loginToken, safeReturn } from "@/lib/novel-auth";
import type { Newsletter } from "@/lib/novel-profile";
import { workBySlug } from "@/lib/novels";
import { SITE_NAME, SITE_URL } from "@/lib/site";

/**
 * ステップ1（メール登録）。ここではまだ登録せず、ログイン用のリンクをメールで送るだけ。
 * リンクを押した時点で、そのアドレスの持ち主だと確かめられる（/api/novel/verify/）
 */
export async function POST(request: Request) {
  const body = await request.json().catch(() => ({}));
  // 人には見えない欄に入力があれば、ロボットとみなして成功のふりをする
  if (body.website) return NextResponse.json({ ok: true });
  if (!isEmail(body.email)) return NextResponse.json({ error: "メールアドレスの形が正しくありません。" }, { status: 400 });
  const newsletter: Newsletter = body.newsletter === "daily" || body.newsletter === "weekly" ? body.newsletter : "none";
  const returnTo = safeReturn(body.returnTo);
  const work = workBySlug(returnTo.split("/")[2] ?? "");
  const dev = !canRegister() && process.env.NODE_ENV !== "production";
  if (!canRegister() && !dev) return NextResponse.json({ error: "現在、登録を受け付けていません。" }, { status: 503 });
  // プレビュー（*.vercel.app）で試すときは、リンクもプレビューに向ける（本番にはまだ無い URL のため）
  const base = process.env.VERCEL_ENV === "preview" && process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : SITE_URL;
  const link = `${base}/api/novel/verify/?token=${loginToken({ email: body.email, newsletter, returnTo, page: returnTo })}`;

  if (dev) {
    // 手元の試験用。Resend の設定が無く、本番でもないときだけ、メールを送らずにリンクを返す
    console.log("novel register (dev): login link", link);
    return NextResponse.json({ ok: true, devLink: link.replace(base, "") });
  }

  const title = work ? `『${work.title}』` : "小説";
  const text = [
    `${SITE_NAME}の${title}をお読みいただき、ありがとうございます。`,
    "",
    "次のリンクを開くと、読んでいたページの続きから読めます（24時間有効）。",
    link,
    "",
    "登録すると、小説の新しい作品や話の公開のお知らせをメールでお送りします。お知らせにはスポンサーの広告が入ることがあります。配信はメール内のリンクからいつでも停止できます。",
    newsletter !== "none" ? `あわせて、ニュースレター（${newsletter === "daily" ? "毎朝" : "週1回・月曜の朝"}）をお送りします。` : "",
    "",
    "お心当たりが無い場合は、このメールを破棄してください。登録はされません。",
    "",
    `${SITE_NAME}（運営：株式会社VRICreatives）`,
    senderAddress(),
    `${SITE_URL}/`,
  ]
    .filter((l, i, a) => l !== "" || a[i - 1] !== "")
    .join("\n");
  const { error } = await resend().emails.send({
    from: fromAddress(),
    to: body.email,
    subject: `【${SITE_NAME}】${title}の続きを読むためのリンク`,
    text,
    html: text
      .split("\n")
      .map((l) => (l === link ? `<p><a href="${escapeHtml(link)}">続きを読む</a></p>` : `<p>${escapeHtml(l) || "&nbsp;"}</p>`))
      .join(""),
  });
  if (error) {
    console.error("novel register: send failed", error.name);
    return NextResponse.json({ error: "メールを送れませんでした。時間をおいてお試しください。" }, { status: 502 });
  }
  return NextResponse.json({ ok: true });
}
