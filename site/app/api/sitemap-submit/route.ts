import { NextResponse } from "next/server";
import { googleEnabled, submitSitemap } from "@/lib/google";
import { SITE_URL } from "@/lib/site";

// Vercel Schedules から2時間ごとに呼ばれ、Search Console にサイトマップを送り直す（vercel.json の schedules）。
// 公開 URL なので CRON_SECRET を必ず確かめる
export async function POST(request: Request) {
  const secret = process.env.CRON_SECRET;
  if (!secret || request.headers.get("authorization") !== `Bearer ${secret}`) {
    return new Response("Unauthorized", { status: 401 });
  }
  if (process.env.VERCEL_ENV && process.env.VERCEL_ENV !== "production") return NextResponse.json({ skipped: "not production" });
  if (!googleEnabled()) return NextResponse.json({ skipped: "GOOGLE_SERVICE_ACCOUNT_JSON is not set" });

  const property = process.env.SEARCH_CONSOLE_PROPERTY ?? "https://aseankeizai.jp/";
  const sitemaps = [`${SITE_URL}/sitemap.xml`, `${SITE_URL}/news-sitemap.xml`];
  const results: Record<string, string> = {};
  for (const s of sitemaps) {
    try {
      await submitSitemap(property, s);
      results[s] = "ok";
    } catch (e) {
      results[s] = e instanceof Error ? e.message : String(e);
      console.error("sitemap-submit:", results[s]);
    }
  }
  const ok = Object.values(results).every((v) => v === "ok");
  return NextResponse.json({ property, results }, { status: ok ? 200 : 502 });
}
