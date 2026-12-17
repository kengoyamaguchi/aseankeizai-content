import { NextResponse } from "next/server";
import { CONTACT_TOPICS } from "@/lib/contact-topics";
import { fromAddress, isEmail, resend } from "@/lib/mail";
import { SITE_NAME } from "@/lib/site";

// 問い合わせフォームの受け口。内容はサイトに保存せず、編集部宛てのメールで届ける。
//   CONTACT_TO … 通知先（既定 japandesk@vri-holdings.com）。複数ならカンマ区切り
// 返信はメールソフトの「返信」でそのまま相手に届くよう、reply_to に送信者のアドレスを入れる。
const DEFAULT_TO = "japandesk@vri-holdings.com";

const clean = (v: unknown, max: number) =>
  typeof v === "string" ? v.replace(/\r\n?/g, "\n").replace(/[\u0000-\u0008\u000b-\u001f]/g, "").trim().slice(0, max) : "";

export async function POST(request: Request) {
  const body = await request.json().catch(() => ({}));

  // ロボットよけ：見えない欄に入力がある、または開いてから3秒未満の送信は、成功のふりをして捨てる
  const openedAt = Number(body.openedAt);
  if (body.website || !Number.isFinite(openedAt) || Date.now() - openedAt < 3000) {
    return NextResponse.json({ ok: true });
  }

  const name = clean(body.name, 100);
  const company = clean(body.company, 200);
  const email = clean(body.email, 254);
  const message = clean(body.message, 5000);
  const topic = CONTACT_TOPICS[body.topic] ? (body.topic as string) : "general";

  if (!name || !isEmail(email) || message.length < 10) {
    return NextResponse.json({ error: "お名前・メールアドレス・内容（10文字以上）を入力してください。" }, { status: 400 });
  }
  // 本文がリンクだらけのものは迷惑投稿とみなす
  if ((message.match(/https?:\/\//g) ?? []).length > 5) {
    return NextResponse.json({ error: "リンクが多すぎるため送信できません。" }, { status: 400 });
  }

  const to = (process.env.CONTACT_TO ?? DEFAULT_TO).split(",").map((s) => s.trim()).filter(Boolean);
  const received = new Intl.DateTimeFormat("ja-JP", { timeZone: "Asia/Tokyo", dateStyle: "medium", timeStyle: "short" }).format(new Date());
  const sent = await Promise.resolve()
    .then(() => resend().emails.send({
    from: fromAddress(),
    to,
    replyTo: email,
    subject: `【${SITE_NAME} 問い合わせ】${CONTACT_TOPICS[topic]}：${name}${company ? `（${company}）` : ""}`,
    text: [
      `${SITE_NAME}のお問い合わせフォームから送信がありました。`,
      `このメールに返信すると、送信者（${email}）に届きます。`,
      "",
      `種類：${CONTACT_TOPICS[topic]}`,
      `お名前：${name}`,
      `会社名：${company || "（なし）"}`,
      `メール：${email}`,
      `受付：${received}`,
      "",
      "―― 内容 ――",
      message,
    ].join("\n"),
    }))
    .catch((e: Error) => ({ error: { name: "exception", message: e.message } }));
  if (sent.error) {
    console.error("contact: send failed", sent.error.name, sent.error.message);
    return NextResponse.json({ error: "送信できませんでした。時間をおいてお試しください。" }, { status: 502 });
  }
  return NextResponse.json({ ok: true });
}
