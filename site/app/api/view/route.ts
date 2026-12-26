import { NextResponse } from "next/server";
import { articleBySlug } from "@/lib/content";
import { japanNewsBySlug } from "@/lib/japan-news";
import { recordView, viewsEnabled } from "@/lib/views";

// 記事ページが開かれたときに、ブラウザから1回だけ呼ばれる（components/ViewBeacon.tsx）。
// 公開中の記事だけを数え、検索エンジンなどのロボットは数えない
const BOT = /bot|crawl|spider|slurp|preview|facebookexternalhit|headless|lighthouse|python|curl|wget/i;

export async function POST(req: Request) {
  if (!viewsEnabled) return new NextResponse(null, { status: 204 });
  if (BOT.test(req.headers.get("user-agent") ?? "")) return new NextResponse(null, { status: 204 });
  const site = req.headers.get("sec-fetch-site");
  if (site && site !== "same-origin") return new NextResponse(null, { status: 204 });
  const body = (await req.json().catch(() => null)) as { slug?: unknown; src?: unknown; kind?: unknown } | null;
  const slug = typeof body?.slug === "string" ? body.slug.slice(0, 200) : "";
  const src = body?.src === "x" ? "x" : undefined; // X の投稿から来た着地だけを別に数える
  const kind = body?.kind === "japan" ? "japan" : "article"; // japan＝日本企業ニュース（別に数える）
  let known: string | undefined;
  if (kind === "japan") {
    known = japanNewsBySlug(slug)?.slug;
  } else {
    const { article, state } = articleBySlug(slug);
    known = state === "visible" ? article?.slug : undefined;
  }
  if (!known) return new NextResponse(null, { status: 204 });
  try {
    await recordView(known, src, kind);
  } catch (e) {
    console.error("view:", e instanceof Error ? e.message : e);
  }
  return new NextResponse(null, { status: 204 });
}
