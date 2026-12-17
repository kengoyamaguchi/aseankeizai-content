import { NextResponse } from "next/server";
import { articlesPublishedBetween } from "@/lib/content";
import { pipeline, viewsEnabled } from "@/lib/views";
import { composePost, postToX, xEnabled } from "@/lib/x";

// Vercel Schedules から10分ごとに呼ばれ、公開時刻を過ぎたばかりの記事を X に投稿する（vercel.json の schedules）。
//   ・直近3時間に公開された記事のうち、まだ投稿していないものを古い順に投稿する
//   ・二重投稿を防ぐため、投稿した記事を Redis に7日間覚えておく
//   ・1回の呼び出しで最大3本、1日（JST）で X_DAILY_LIMIT 本（既定15本）まで
// 公開 URL なので CRON_SECRET を必ず確かめる。本番以外では投稿しない
export const maxDuration = 60;

const jstDay = () => new Date(Date.now() + 9 * 3600_000).toISOString().slice(0, 10).replace(/-/g, "");

export async function POST(request: Request) {
  const secret = process.env.CRON_SECRET;
  if (!secret || request.headers.get("authorization") !== `Bearer ${secret}`) {
    return new Response("Unauthorized", { status: 401 });
  }
  if (process.env.VERCEL_ENV && process.env.VERCEL_ENV !== "production") return NextResponse.json({ skipped: "not production" });
  if (!xEnabled()) return NextResponse.json({ skipped: "X keys are not set" });
  if (!viewsEnabled) return NextResponse.json({ skipped: "redis is not set" });

  const limit = Number(process.env.X_DAILY_LIMIT ?? 15);
  const countKey = `x:count:${jstDay()}`;
  const now = new Date();
  const candidates = articlesPublishedBetween(new Date(now.getTime() - 3 * 3600_000), now)
    .filter((a) => a.country) // まとめ記事（国なし）は投稿しない
    .reverse(); // 古い順
  const posted: string[] = [];
  const errors: string[] = [];

  for (const a of candidates) {
    if (posted.length >= 3) break;
    const [count] = await pipeline([["GET", countKey]]);
    if (Number(count?.result ?? 0) >= limit) break;
    // 先に「投稿中」の印を付ける（同時に2回呼ばれても1回しか投稿しない）
    const [lock] = await pipeline([["SET", `x:posted:${a.slug}`, "pending", "NX", "EX", 600]]);
    if (lock?.result !== "OK") continue;
    try {
      const id = await postToX(composePost(a));
      await pipeline([
        ["SET", `x:posted:${a.slug}`, id, "EX", 7 * 86400],
        ["INCR", countKey],
        ["EXPIRE", countKey, 2 * 86400],
      ]);
      posted.push(a.slug);
    } catch (e) {
      const msg = e instanceof Error ? e.message : String(e);
      console.error("x-post:", a.slug, msg);
      errors.push(`${a.slug}: ${msg}`);
      // 失敗した記事は印を消し、次の回にもう一度試す。ただし上限や権限の失敗なら今回はやめる
      await pipeline([["DEL", `x:posted:${a.slug}`]]);
      break;
    }
  }
  return NextResponse.json({ posted, errors }, { status: errors.length ? 502 : 200 });
}
