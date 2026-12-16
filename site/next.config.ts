import type { NextConfig } from "next";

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
