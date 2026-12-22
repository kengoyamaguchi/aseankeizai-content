import { createHash } from "node:crypto";
import { NextResponse } from "next/server";
import { articlesPublishedBetween, countries, type Article } from "@/lib/content";
import { escapeHtml, fromAddress, makeUnsubscribeToken, resend, segmentId, senderAddress, type Plan } from "@/lib/mail";
import { describePrefs, filterArticles, loadPrefs, prefsKey, prefsStoreReady, type Prefs } from "@/lib/newsletter";
import { pipeline } from "@/lib/views";
import { absoluteUrl, articlePath, jstDateKey, SITE_NAME, SITE_URL, PUBLISHER } from "@/lib/site";

// Vercel Schedules から呼ばれる新着まとめメール（vercel.json の schedules）。
//   daily  … 毎朝7時（JST）に、前日7時からの24時間の新着
//   weekly … 毎週月曜7時（JST）に、直近7日の新着（国ごとに上位を抜粋）
// 読者ごとに選んだ国・カテゴリーで記事を絞るので、Broadcast ではなく1人1通ずつ送る（Resend の batch、100通ずつ）。
// 同じ設定の人には同じ本文を使い、合う記事が無い人には送らない。
// 公開 URL なので CRON_SECRET を必ず確かめる。同じ日に2回呼ばれても二重に送らないよう、
// 送り終えた日を Redis に残し、batch には宛先と日付から作った idempotency key を付ける。
export const maxDuration = 300;

type Recipient = { email: string; prefs: Prefs };

export async function POST(request: Request, { params }: { params: Promise<{ plan: string }> }) {
  const secret = process.env.CRON_SECRET;
  if (!secret || request.headers.get("authorization") !== `Bearer ${secret}`) {
    return new Response("Unauthorized", { status: 401 });
  }
  const { plan: p } = await params;
  if (p !== "daily" && p !== "weekly") return new Response("Not found", { status: 404 });
  const plan: Plan = p;
  const dry = new URL(request.url).searchParams.get("dry") === "1";
  const segment = await segmentId();
  if (!segment || !prefsStoreReady()) return NextResponse.json({ skipped: "segment or prefs store is not ready" });

  const to = new Date();
  const from = new Date(to.getTime() - (plan === "daily" ? 1 : 7) * 86400_000);
  const all = articlesPublishedBetween(from, to);
  if (all.length === 0) return NextResponse.json({ skipped: "no articles" });

  const day = jstDateKey(to);
  const doneKey = `nl:sent:${plan}:${day}`;
  if (!dry) {
    const [done] = await pipeline([["GET", doneKey]]);
    if (done?.result) return NextResponse.json({ skipped: "already sent", day });
  }

  // 宛先：購読者の Segment にいて、配信停止になっておらず、この配信（毎朝／週1回）を選んだ人
  const client = resend();
  const emails: string[] = [];
  let after: string | undefined;
  for (let page = 0; page < 200; page++) {
    const res = await client.contacts.list({ segmentId: segment, limit: 100, ...(after ? { after } : {}) });
    if (res.error) {
      console.error("digest: contacts.list failed", res.error.name, res.error.message);
      return NextResponse.json({ error: "contacts.list" }, { status: 502 });
    }
    const list = res.data?.data ?? [];
    for (const c of list) if (!c.unsubscribed) emails.push(c.email.toLowerCase());
    if (!res.data?.has_more || list.length === 0) break;
    after = list[list.length - 1].id;
  }
  const prefs = await loadPrefs(emails);
  const recipients: Recipient[] = [...new Set(emails)]
    .filter((e) => prefs.get(e)?.plan === plan)
    .sort()
    .map((email) => ({ email, prefs: prefs.get(email)! }));

  // 同じ設定の人ごとにまとめ、本文を1回だけ作る
  const groups = new Map<string, { prefs: Prefs; articles: Article[]; emails: string[] }>();
  for (const r of recipients) {
    const k = prefsKey(r.prefs);
    if (!groups.has(k)) groups.set(k, { prefs: r.prefs, articles: filterArticles(all, r.prefs), emails: [] });
    groups.get(k)!.emails.push(r.email);
  }

  const messages = [...groups.values()].flatMap((g) => {
    if (g.articles.length === 0) return [];
    const subject =
      plan === "daily"
        ? `【${SITE_NAME}】${day.slice(5).replace("-", "/")} 朝刊 ${g.articles[0].title}ほか${g.articles.length}本`
        : `【${SITE_NAME}】週間まとめ（${g.articles.length}本）`;
    const html = renderDigest(g.articles, plan, g.prefs);
    return g.emails.map((email) => {
      const unsub = `${SITE_URL}/api/unsubscribe/?token=${makeUnsubscribeToken(email)}`;
      return {
        from: fromAddress(),
        to: email,
        subject,
        html: html.replace("__UNSUBSCRIBE_URL__", unsub),
        headers: { "List-Unsubscribe": `<${unsub}>`, "List-Unsubscribe-Post": "List-Unsubscribe=One-Click" },
      };
    });
  });

  const summary = {
    day,
    articles: all.length,
    subscribers: recipients.length,
    groups: groups.size,
    sending: messages.length,
    skippedNoMatch: recipients.length - messages.length,
  };
  if (dry) return NextResponse.json({ dry: true, ...summary, sample: messages[0] ? { subject: messages[0].subject } : null });

  let sent = 0;
  for (let i = 0; i < messages.length; i += 100) {
    const chunk = messages.slice(i, i + 100);
    const idem = createHash("sha256").update(`${plan}|${day}|${chunk.map((m) => m.to).join(",")}`).digest("hex").slice(0, 40);
    const { error } = await client.batch.send(chunk, { idempotencyKey: `digest-${idem}` });
    if (error) {
      console.error("digest: batch failed", error.name, error.message);
      return NextResponse.json({ error: error.name, sent, ...summary }, { status: 502 });
    }
    sent += chunk.length;
  }
  await pipeline([["SET", doneKey, String(sent), "EX", 3 * 86400]]);
  return NextResponse.json({ sent, ...summary });
}

function renderDigest(articles: Article[], plan: Plan, prefs: Prefs) {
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
いまの配信の設定：${escapeHtml(describePrefs(prefs))}（<a href="${SITE_URL}/newsletter/" style="color:#5d6470">変更する</a>）<br>
配信の停止は<a href="__UNSUBSCRIBE_URL__" style="color:#5d6470">こちら</a>から。<br>
送信者：${PUBLISHER}　${escapeHtml(senderAddress())}<br>
お問い合わせ：<a href="${SITE_URL}/contact/" style="color:#5d6470">${SITE_URL}/contact/</a>
</p></div></body></html>`;
}
