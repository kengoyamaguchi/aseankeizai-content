import { NextResponse } from "next/server";
import { articlesPublishedBetween, type Article } from "@/lib/content";
import { pipeline, viewsEnabled, xClicks } from "@/lib/views";
import { composeLinkReply, composePost, postToX, xEnabled } from "@/lib/x";

// Vercel Schedules から1日3回呼ばれ（vercel.json の schedules）、そのとき一番強い記事を1本だけ X に投稿する。
// 本文は「見出し＋リード」で完結させ、記事の URL は本文ではなく自分への返信に置く（理由は lib/x.ts の冒頭）。
//
// 上限（X API の無料枠は投稿・返信あわせて月500件が目安）。環境変数で変えられる
//   X_MONTHLY_LIMIT      1か月（JST）の投稿数の上限。既定 200（返信を含めても無料枠に収まる）
//   X_DAILY_LIMIT        1日（JST）の上限。既定 3
//   X_PER_COUNTRY_DAILY  1日に同じ国から投稿する上限。既定 1（6か国に散らす）
//   X_LOOKBACK_HOURS     さかのぼって候補にする時間。既定 10（1日3回なので取りこぼさない幅）
// 二重投稿を防ぐため、投稿した記事を Redis（x:posted）に覚えておく。
// ?dry=1 を付けると、投稿も記録もせず、投稿する予定の文面だけを返す（確認用）。
// 公開 URL なので CRON_SECRET を必ず確かめる。本番以外では投稿しない
export const maxDuration = 60;

const num = (v: string | undefined, d: number) => (v && Number.isFinite(Number(v)) ? Number(v) : d);
const jst = () => new Date(Date.now() + 9 * 3600_000).toISOString();

/**
 * どの記事を出すか。読者は東南アジアで働く日本のビジネスパーソンなので、
 * 具体的な数字がある記事と、日本・日系企業に関わる記事を上に置く。同点なら新しい記事。
 */
function score(a: Article): number {
  let n = 0;
  if (a.dataFigure) n += 2;
  if (a.chart) n += 1;
  if (a.articleType === "analysis") n += 1;
  const jp = /日本|日系/;
  if (jp.test(a.title) || a.tags.some((t) => jp.test(t))) n += 2;
  return n;
}

export async function POST(request: Request) {
  const secret = process.env.CRON_SECRET;
  if (!secret || request.headers.get("authorization") !== `Bearer ${secret}`) {
    return new Response("Unauthorized", { status: 401 });
  }
  const dry = new URL(request.url).searchParams.get("dry") === "1";
  if (!dry && process.env.VERCEL_ENV && process.env.VERCEL_ENV !== "production") {
    return NextResponse.json({ skipped: "not production" });
  }
  if (!viewsEnabled) return NextResponse.json({ skipped: "redis is not set" });
  if (!dry && !xEnabled()) return NextResponse.json({ skipped: "X keys are not set" });

  const limits = {
    month: num(process.env.X_MONTHLY_LIMIT, 200),
    day: num(process.env.X_DAILY_LIMIT, 3),
    country: num(process.env.X_PER_COUNTRY_DAILY, 1),
  };
  const day = jst().slice(0, 10).replace(/-/g, "");
  // 数える鍵は x2: から始める。前の作り（1日15本・月450本）が同じ x:month を使っていたため、
  // 作り直した直後は12月分が既に上限を超えていて、12/21以降1本も出せていなかった。
  // x:posted だけは前の作りと共用する（前に出した記事をもう一度出さないため）
  const keys = { month: `x2:month:${day.slice(0, 6)}`, day: `x2:count:${day}`, country: `x2:country:${day}`, posted: "x:posted" };

  const now = new Date();
  const candidates: Article[] = articlesPublishedBetween(
    new Date(now.getTime() - num(process.env.X_LOOKBACK_HOURS, 10) * 3600_000),
    now,
  ).filter((a) => a.country); // まとめ記事（国なし）は投稿しない
  if (candidates.length === 0) return NextResponse.json({ dry, posted: null, skipped: "no new articles" });

  // Redis への問い合わせは4命令だけ（Upstash の無料枠を使い過ぎない）
  const [m, d, c, done] = await pipeline([
    ["GET", keys.month],
    ["GET", keys.day],
    ["HGETALL", keys.country],
    ["SMISMEMBER", keys.posted, ...candidates.map((a) => a.slug)],
  ]);
  const monthCount = Number(m?.result ?? 0);
  const dayCount = Number(d?.result ?? 0);
  const perCountry = new Map<string, number>();
  const flat = (c?.result as string[] | null) ?? [];
  for (let k = 0; k + 1 < flat.length; k += 2) perCountry.set(flat[k], Number(flat[k + 1]));
  const already = ((done?.result as number[] | null) ?? []).map(Number);

  if (monthCount >= limits.month) return NextResponse.json({ dry, posted: null, skipped: "monthly limit" });
  if (dayCount >= limits.day) return NextResponse.json({ dry, posted: null, skipped: "daily limit" });

  // 出せる候補のうち、点数が高いものを1本。同点なら新しい記事
  const pick = candidates
    .filter((a, i) => already[i] !== 1 && (perCountry.get(a.country!) ?? 0) < limits.country)
    .sort((x, y) => score(y) - score(x) || Date.parse(y.publishAt) - Date.parse(x.publishAt))[0];
  if (!pick) return NextResponse.json({ dry, posted: null, skipped: "nothing left to post" });

  const text = composePost(pick);
  const reply = composeLinkReply(pick);
  // ?dry=1 は投稿の下見のほか、直近7日に X から記事に来た数を見るのにも使う（投稿の効き目の唯一の手がかり）
  if (dry) return NextResponse.json({ dry, slug: pick.slug, score: score(pick), text, reply, clicks7d: await xClicks(7) });

  let id: string;
  try {
    id = await postToX(text);
  } catch (e) {
    return NextResponse.json({ posted: null, error: String(e) }, { status: 500 });
  }
  // 本文の投稿が通ったら、記録を先にして二重投稿を止める。返信は失敗しても投稿自体は残す
  await pipeline([
    ["SADD", keys.posted, pick.slug],
    ["INCR", keys.day],
    ["EXPIRE", keys.day, 3 * 86400],
    ["INCR", keys.month],
    ["EXPIRE", keys.month, 40 * 86400],
    ["HINCRBY", keys.country, pick.country!, 1],
    ["EXPIRE", keys.country, 3 * 86400],
  ]);
  let replyId: string | null = null;
  let replyError: string | null = null;
  try {
    replyId = await postToX(reply, id);
  } catch (e) {
    replyError = String(e);
  }
  return NextResponse.json({ posted: { slug: pick.slug, id, replyId, text }, ...(replyError ? { replyError } : {}) });
}
