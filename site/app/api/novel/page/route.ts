import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { READER_COOKIE, readReader } from "@/lib/novel-auth";
import { episodeOf, requiredStep, workBySlug } from "@/lib/novels";

const noStore = { "Cache-Control": "private, no-store" };

/** 登録が要るページの本文。ログインの段階が足りていれば本文を、足りなければ { locked, need, step } を返す */
export async function GET(request: Request) {
  const q = new URL(request.url).searchParams;
  const work = workBySlug(q.get("w") ?? "");
  const ep = work && episodeOf(work, q.get("e") ?? "");
  const page = Number(q.get("p") ?? 1);
  if (!work || !ep || !Number.isInteger(page) || page < 1 || page > ep.pages.length) {
    return NextResponse.json({ error: "not found" }, { status: 404, headers: noStore });
  }
  const need = requiredStep(work, ep, page);
  const reader = readReader((await cookies()).get(READER_COOKIE)?.value);
  const step = reader?.step ?? 0;
  // 足りないときも 200 で返す（ブラウザの開発者ツールにエラーとして出さないため）。本文は入れない
  if (step < need) return NextResponse.json({ locked: true, need, step }, { headers: noStore });
  return NextResponse.json({ html: ep.pages[page - 1] }, { headers: noStore });
}
