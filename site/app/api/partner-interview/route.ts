import { NextResponse } from "next/server";
import { fromAddress, isEmail, resend } from "@/lib/mail";
import { ALL_FIELDS, CONSENTS, PHOTO_MAX_BYTES, PHOTO_MAX_COUNT, SECTIONS } from "@/lib/partner-interview";
import { SITE_NAME } from "@/lib/site";

// インタビュー応募フォームの受け口。回答はサイトに保存せず、編集部宛てのメールで届ける。
//   宛先は問い合わせと同じ CONTACT_TO（既定 japandesk@vri-holdings.com）
// 写真はメールに添付し、回答の全文を answers.json としても添付する（記事化の作業で読みやすいように）
const DEFAULT_TO = "japandesk@vri-holdings.com";

const clean = (v: FormDataEntryValue | null, max: number) =>
  typeof v === "string" ? v.replace(/\r\n?/g, "\n").replace(/[\u0000-\u0008\u000b-\u001f]/g, "").trim().slice(0, max) : "";

const fail = (error: string, status = 400) => NextResponse.json({ error }, { status });

export async function POST(request: Request) {
  const form = await request.formData().catch(() => null);
  if (!form) return fail("Invalid request.");

  // ロボットよけ：見えない欄に入力がある、または開いてから10秒未満の送信は、成功のふりをして捨てる
  const openedAt = Number(form.get("openedAt"));
  if (form.get("company_url2") || !Number.isFinite(openedAt) || Date.now() - openedAt < 10_000) {
    return NextResponse.json({ ok: true });
  }

  // 回答を定義どおりに読み、選択肢は定義にある値だけを通す
  const answers: Record<string, string | string[]> = {};
  for (const f of ALL_FIELDS) {
    if (f.type === "checkbox") {
      const allowed = new Set(f.options!.map((o) => o.value));
      answers[f.name] = form.getAll(f.name).filter((v): v is string => typeof v === "string" && allowed.has(v));
    } else if (f.type === "select" || f.type === "radio") {
      const v = clean(form.get(f.name), 50);
      answers[f.name] = f.options!.some((o) => o.value === v) ? v : "";
    } else {
      answers[f.name] = clean(form.get(f.name), f.max ?? 200);
    }
    const value = answers[f.name];
    if (f.required && (Array.isArray(value) ? value.length === 0 : !value)) return fail(`Please answer: ${f.label}`);
  }
  const consents = Object.fromEntries(CONSENTS.map((c) => [c.name, form.get(c.name) === "1"]));
  for (const c of CONSENTS) if (c.required && !consents[c.name]) return fail(`Please check: ${c.label}`);

  const email = answers.contact_email as string;
  if (!isEmail(email)) return fail("Please enter a valid email address.");
  for (const name of ["website", "video_url"]) {
    const v = answers[name] as string;
    if (v && !/^https?:\/\/\S+$/i.test(v)) return fail("Please enter links starting with https://");
  }
  const allText = Object.values(answers).flat().join("\n");
  if ((allText.match(/https?:\/\//g) ?? []).length > 10) return fail("Too many links.");

  // 写真：ブラウザで JPEG に縮小済みのものだけを受ける
  const photos = form.getAll("photos").filter((p): p is File => typeof p !== "string" && p.size > 0);
  if (photos.length > PHOTO_MAX_COUNT) return fail(`Please send up to ${PHOTO_MAX_COUNT} photos.`);
  const attachments: { filename: string; content: Buffer }[] = [];
  for (const [i, p] of photos.entries()) {
    const buf = Buffer.from(await p.arrayBuffer());
    const isJpeg = buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff;
    if (!isJpeg || buf.length > PHOTO_MAX_BYTES) return fail("A photo could not be read. Please try another photo.");
    attachments.push({ filename: `photo-${i + 1}.jpg`, content: buf });
  }
  if ((photos.length > 0 || answers.video_url) && !consents.consent_media) {
    return fail("Please allow us to use your photos and video, or remove them.");
  }

  // 編集部向けのメール本文。選択肢は英語の表示名に直し、日本語の項目名を付ける
  const show = (name: string) => {
    const f = ALL_FIELDS.find((x) => x.name === name)!;
    const v = answers[name];
    const label = (x: string) => f.options?.find((o) => o.value === x)?.label ?? x;
    return Array.isArray(v) ? v.map(label).join(" / ") : label(v);
  };
  const lines = [
    `${SITE_NAME}のインタビュー応募フォーム（/partner-interview/）から応募がありました。`,
    `このメールに返信すると、応募者（${email}）に届きます。写真 ${attachments.length} 枚を添付しています。`,
    "",
  ];
  for (const s of SECTIONS) {
    lines.push(`■ ${s.ja}（${s.title}）`);
    for (const f of s.fields) {
      const v = show(f.name);
      if (v) lines.push(`【${f.ja}】`, v, "");
    }
    lines.push("");
  }
  lines.push("■ 同意");
  for (const c of CONSENTS) lines.push(`${consents[c.name] ? "✔" : "－"} ${c.ja}`);
  const received = new Intl.DateTimeFormat("ja-JP", { timeZone: "Asia/Tokyo", dateStyle: "medium", timeStyle: "short" }).format(new Date());
  lines.push("", `受付：${received}`);

  const json = JSON.stringify({ receivedAt: new Date().toISOString(), answers, consents }, null, 2);
  const to = (process.env.CONTACT_TO ?? DEFAULT_TO).split(",").map((s) => s.trim()).filter(Boolean);
  const company = answers.company_name as string;
  const sent = await Promise.resolve()
    .then(() =>
      resend().emails.send({
        from: fromAddress(),
        to,
        replyTo: email,
        subject: `【${SITE_NAME} インタビュー応募】${company}（${show("country")}・${show("industry")}）`,
        text: lines.join("\n"),
        attachments: [...attachments, { filename: "answers.json", content: Buffer.from(json, "utf8") }],
      }),
    )
    .catch((e: Error) => ({ error: { name: "exception", message: e.message } }));
  if (sent.error) {
    console.error("partner-interview: send failed", sent.error.name, sent.error.message);
    return fail("We could not send your answers. Please try again later.", 502);
  }
  return NextResponse.json({ ok: true });
}
