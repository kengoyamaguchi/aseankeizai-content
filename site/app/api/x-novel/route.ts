import { NextResponse } from "next/server";
import { freeEpisodes, works } from "@/lib/novels";
import { pipeline, viewsEnabled } from "@/lib/views";
import { composeNovelPost, composeNovelReply, postToX, xEnabled } from "@/lib/x";

// Vercel Schedules から週2回呼ばれ（vercel.json の schedules）、小説の1話の冒頭を X に投稿する。
// ねらいは小説そのものを読んでもらうこと。登録なしで読める話を順に回し、どこまで出したかを Redis に覚えておく。
// 記事と同じで、本文は抜粋だけにして、URL は自分への返信に置く（理由は lib/x.ts の冒頭）。
//
//   X_NOVEL_WORK  出す作品の slug。既定は最初の作品
// ?dry=1 を付けると、投稿も記録もせず、投稿する予定の文面だけを返す（確認用）。
export const maxDuration = 60;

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

  const slug = process.env.X_NOVEL_WORK;
  const work = (slug ? works.find((w) => w.slug === slug) : works[0]) ?? null;
  if (!work) return NextResponse.json({ skipped: "no work" });
  const episodes = freeEpisodes(work); // 登録なしで読める話だけを出す
  if (episodes.length === 0) return NextResponse.json({ skipped: "no free episodes" });

  const key = `x:novel:${work.slug}`;
  const [cur] = await pipeline([["GET", key]]);
  const i = Number(cur?.result ?? 0) % episodes.length;
  const e = episodes[i];

  const text = composeNovelPost(work, e);
  const reply = composeNovelReply(work, e);
  if (dry) return NextResponse.json({ dry, work: work.slug, episode: e.file, text, reply });

  let id: string;
  try {
    id = await postToX(text);
  } catch (err) {
    return NextResponse.json({ posted: null, error: String(err) }, { status: 500 });
  }
  // 次の話へ進める。1周したら最初に戻る
  await pipeline([["SET", key, String((i + 1) % episodes.length)]]);
  let replyId: string | null = null;
  let replyError: string | null = null;
  try {
    replyId = await postToX(reply, id);
  } catch (err) {
    replyError = String(err);
  }
  return NextResponse.json({ posted: { work: work.slug, episode: e.file, id, replyId, text }, ...(replyError ? { replyError } : {}) });
}
