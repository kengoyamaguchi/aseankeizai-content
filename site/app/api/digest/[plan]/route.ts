import { NextResponse } from "next/server";
import { articlesPublishedBetween, countries, type Article } from "@/lib/content";
import { escapeHtml, fromAddress, resend, segmentId, senderAddress, topicId, type Plan } from "@/lib/mail";
import { absoluteUrl, articlePath, jstDateKey, SITE_NAME, SITE_URL, PUBLISHER } from "@/lib/site";

// Vercel Schedules から呼ばれる新着まとめメール（vercel.json の schedules）。
//   daily  … 毎朝7時（JST）に、前日7時からの24時間の新着
//   weekly … 毎週月曜7時（JST）に、直近7日の新着（国ごとに上位を抜粋）
// 公開 URL なので CRON_SECRET を必ず確かめる。
// 同じ日に2回呼ばれても二重に送らないよう、Broadcast の名前（日付つき）で送信済みかを見る。
export const maxDuration = 60;

export async function POST(request: Request, { params }: { params: Promise<{ plan: string }> }) {
  const secret = process.env.CRON_SECRET;
  if (!secret || request.headers.get("authorization") !== `Bearer ${secret}`) {
    return new Response("Unauthorized", { status: 401 });
  }
  const { plan: p } = await params;
  if (p !== "daily" && p !== "weekly") return new Response("Not found", { status: 404 });
  const plan: Plan = p;
  const segment = await segmentId();
  const topic = await topicId(plan);
  if (!segment || !topic) return NextResponse.json({ skipped: `segment or topic for ${plan} is not ready` });

  const to = new Date();
  const from = new Date(to.getTime() - (plan === "daily" ? 1 : 7) * 86400_000);
  const articles = articlesPublishedBetween(from, to);
  if (articles.length === 0) return NextResponse.json({ skipped: "no articles" });

  const name = `${plan}-${jstDateKey(to)}`;
  const client = resend();
  const existing = await client.broadcasts.list();
  if (existing.data?.data.some((b) => b.name === name)) return NextResponse.json({ skipped: "already sent", name });

  const subject =
    plan === "daily"
      ? `【${SITE_NAME}】${jstDateKey(to).slice(5).replace("-", "/")} 朝刊 ${articles[0].title}ほか${articles.length}本`
      : `【${SITE_NAME}】週間まとめ（${articles.length}本）`;

  const { data, error } = await client.broadcasts.create({
    name,
    segmentId: segment,
    topicId: topic, // この配信を「受け取る」にした人だけに送る
    from: fromAddress(),
    subject,
    previewText: articles[0].lead.slice(0, 90),
    html: renderDigest(articles, plan),
    send: true,
  });
  if (error) {
    console.error("digest: broadcast failed", error.name);
    return NextResponse.json({ error: error.name }, { status: 502 });
  }
  return NextResponse.json({ sent: name, id: data?.id, articles: articles.length });
}

function renderDigest(articles: Article[], plan: Plan) {
  const perCountry = plan === "daily" ? 10 : 5;
  const sections = countries
    .map((c) => {
      const list = articles.filter((a) => a.country === c.name).slice(0, perCountry);
      if (list.length === 0) return "";
      const items = list
        .map(
          (a) => `<tr><td style="padding:10px 0;border-bottom:1px solid #e2e4e8">
<a href="${absoluteUrl(articlePath(a.slug))}?utm_source=newsletter&utm_medium=email&utm_campaign=${plan}" style="color:#14254a;font-weight:700;font-size:16px;text-decoration:none">${escapeHtml(a.title)}</a>
<div style="color:#5d6470;font-size:13px;line-height:1.7;margin-top:4px">${escapeHtml(a.lead)}</div></td></tr>`,
        )
        .join("");
      return `<h2 style="font-size:15px;color:#fff;background:#b3262d;display:inline-block;padding:2px 8px;margin:24px 0 4px">${c.name}</h2><table width="100%" cellpadding="0" cellspacing="0">${items}</table>`;
    })
    .join("");
  return `<!doctype html><html lang="ja"><body style="margin:0;background:#f5f6f8">
<div style="max-width:640px;margin:0 auto;background:#fff;padding:24px;font-family:'Hiragino Sans','Noto Sans JP',sans-serif;color:#1c1f26">
<div style="font-size:22px;font-weight:700;color:#14254a;border-bottom:3px solid #14254a;padding-bottom:8px">${SITE_NAME}</div>
${sections}
<p style="margin-top:24px"><a href="${SITE_URL}/?utm_source=newsletter&utm_medium=email&utm_campaign=${plan}" style="color:#b3262d">すべての新着を見る →</a></p>
<hr style="border:0;border-top:1px solid #e2e4e8;margin:24px 0">
<p style="font-size:12px;color:#5d6470;line-height:1.7">
このメールは${SITE_NAME}のメール配信に登録された方にお送りしています。<br>
配信の停止は<a href="{{{RESEND_UNSUBSCRIBE_URL}}}" style="color:#5d6470">こちら</a>から。<br>
送信者：${PUBLISHER}　${escapeHtml(senderAddress())}<br>
お問い合わせ：<a href="${SITE_URL}/contact/" style="color:#5d6470">${SITE_URL}/contact/</a>
</p></div></body></html>`;
}
