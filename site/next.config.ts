import type { NextConfig } from "next";
import { existsSync, readFileSync } from "node:fs";

// 分野の URL は WordPress の slug（economy, policy …）。taxonomy.json の slug（politics-policy …）からは転送する
const wpCats: { name: string; slug: string }[] = existsSync("../legacy/categories.json")
  ? JSON.parse(readFileSync("../legacy/categories.json", "utf8"))
  : [];
const taxonomy: { categories: { name: string; slug: string }[] } = JSON.parse(readFileSync("../taxonomy.json", "utf8"));
const categoryRedirects = taxonomy.categories.flatMap((c) => {
  const wp = wpCats.find((w) => w.name === c.name);
  return wp && wp.slug !== c.slug
    ? [
        { source: `/category/${c.slug}`, destination: `/category/${wp.slug}/`, permanent: true },
        { source: `/category/${c.slug}/:rest+`, destination: `/category/${wp.slug}/:rest+/`, permanent: true },
      ]
    : [];
});

const nextConfig: NextConfig = {
  // WordPress と同じく URL の末尾にスラッシュを付ける（検索順位と外部リンクを保つ）
  trailingSlash: true,
  // 画像はビルド時に用意したものをそのまま配る（Vercel の画像最適化の課金を避ける）
  images: { unoptimized: true },
  async redirects() {
    return [
      // 旧サイトの検索とサイトマップ
      { source: "/", has: [{ type: "query", key: "s", value: "(?<q>.*)" }], destination: "/search/?q=:q", permanent: true },
      { source: "/wp-sitemap.xml", destination: "/sitemap.xml", permanent: true },
      { source: "/:file(wp-sitemap-.*\\.xml)", destination: "/sitemap.xml", permanent: true },
      // 記事ごとのコメントフィードは記事へ
      { source: "/:slug/feed", destination: "/:slug/", permanent: true },
      ...categoryRedirects,
    ];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        ],
      },
    ];
  },
};

export default nextConfig;
