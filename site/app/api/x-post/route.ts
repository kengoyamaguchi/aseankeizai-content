import { NextResponse } from "next/server";
import { articlesPublishedBetween, type Article } from "@/lib/content";
import { pipeline, viewsEnabled } from "@/lib/views";
import { composePost, postToX, xEnabled } from "@/lib/x";

// Vercel Schedules から10分ごとに呼ばれ、公開時刻を過ぎたばかりの記事を X に投稿する（vercel.json の schedules）。
// 記事の URL を付けて投稿し、X には記事ページの og:image / twitter:image（記事のイラスト）を読ませて、
// 大きなサムネイル付きのカードで表示させる。画像のアップロードは使わない（API の回数を使わないため）。
//
// X API の無料枠（月500件が目安）に収めるための上限。環境変数で変えられる
//   X_MONTHLY_LIMIT      1か月（JST）の上限。既定 450（無料枠に余裕を残す）
//   X_DAILY_LIMIT        1日（JST）の上限。既定 15（15本×31日＝465本）
//   X_PER_COUNTRY_DAILY  1日に1つの国から投稿する上限。既定 3（6か国に散らす）
// 二重投稿を防ぐため、投稿した記事を Redis（x:posted）に覚えておく。1回の呼び出しで最大2本。
// ?dry=1 を付けると、投稿も記録もせず、投稿する予定の文面だけを返す（確認用）。
// 公開 URL なので CRON_SECRET を必ず確かめる。本番以外では投稿しない
export const maxDuration = 60;

const num = (v: string | undefined, d: number) => (v && Number.isFinite(Number(v)) ? Number(v) : d);
const jst = () => new Date(Date.now() + 9 * 3600_000).toISOString();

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
    month: num(process.env.X_MONTHLY_LIMIT, 450),
    day: num(process.env.X_DAILY_LIMIT, 15),
    country: num(process.env.X_PER_COUNTRY_DAILY, 3),
  };
  const day = jst().slice(0, 10).replace(/-/g, "");
  const keys = { month: `x:month:${day.slice(0, 6)}`, day: `x:count:${day}`, country: `x:country:${day}`, posted: "x:posted" };

  const now = new Date();
  const candidates: Article[] = articlesPublishedBetween(new Date(now.getTime() - num(process.env.X_LOOKBACK_HOURS, 3) * 3600_000), now)
    .filter((a) => a.country) // まとめ記事（国なし）は投稿しない
    .reverse(); // 古い順
  if (candidates.length === 0) return NextResponse.json({ dry, posted: [], skipped: ["no new articles"] });

  // Redis への問い合わせは1回の呼び出しで4命令だけ（Upstash の無料枠を使い過ぎない）
  const [m, d, c, done] = await pipeline([
    ["GET", keys.month],
    ["GET", keys.day],
    ["HGETALL", keys.country],
    ["SMISMEMBER", keys.posted, ...candidates.map((a) => a.slug)],
  ]);
  let monthCount = Number(m?.result ?? 0);
  let dayCount = Number(d?.result ?? 0);
  const perCountry = new Map<string, number>();
  const flat = (c?.result as string[] | null) ?? [];
  for (let k = 0; k + 1 < flat.length; k += 2) perCountry.set(flat[k], Number(flat[k + 1]));
  const already = ((done?.result as number[] | null) ?? []).map(Number);

  const posted: { slug: string; id?: string; text: string }[] = [];
  const skipped: string[] = [];
  const errors: string[] = [];

  for (const [idx, a] of candidates.entries()) {
    if (posted.length >= 2) break;
    if (already[idx] === 1) continue;
    if (monthCount >= limits.month) {
      skipped.push("monthly limit");
      break;
    }
    if (dayCount >= limits.day) {
      skipped.push("daily limit");
      break;
    }
    const country = a.country!;
    if ((perCountry.get(country) ?? 0) >= limits.country) {
      skipped.push(`${a.slug}: country limit (${country})`);
      continue;
    }
    const text = composePost(a);
    if (dry) {
      posted.push({ slug: a.slug, text });
      continue;
    }
    // 先に「投稿中」の印を付ける（同時に2回呼ばれても1回しか投稿しない）
    const [lock] = await pipeline([["SET", `x:lock:${a.slug}`, "1", "NX", "EX", 600]]);
    if (lock?.result !== "OK") continue;
    try {
      const id = await postToX(text);
      await pipeline([
        ["SADD", keys.posted, a.slug],
        ["INCR", keys.month],
        ["EXPIRE", keys.month, 40 * 86400],
        ["INCR", keys.day],
        ["EXPIRE", keys.day, 2 * 86400],
        ["HINCRBY", keys.country, country, 1],
        ["EXPIRE", keys.country, 2 * 86400],
      ]);
      monthCount++;
      dayCount++;
      perCountry.set(country, (perCountry.get(country) ?? 0) + 1);
      posted.push({ slug: a.slug, id, text });
    } catch (e) {
      const msg = e instanceof Error ? e.message : String(e);
      console.error("x-post:", a.slug, msg);
      errors.push(`${a.slug}: ${msg}`);
      // 失敗した記事は印を消し、次の回にもう一度試す。上限・権限の失敗も考え、今回はここでやめる
      await pipeline([["DEL", `x:lock:${a.slug}`]]);
      break;
    }
  }
  return NextResponse.json({ dry, limits, posted, skipped, errors }, { status: errors.length ? 502 : 200 });
}
