import type { Metadata } from "next";
import { Noto_Sans_JP, Noto_Serif_JP } from "next/font/google";
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/site";
import { SiteFooter, SiteHeader } from "@/components/SiteHeader";
import "./globals.css";

// next/font はビルド時にフォントを取り込み、サイト自身から配る（外部のフォント配信に頼らない）
const sans = Noto_Sans_JP({ variable: "--font-sans", weight: ["400", "500", "700"], preload: false });
const serif = Noto_Serif_JP({ variable: "--font-serif", weight: ["500", "600", "700"], preload: false });

// プレビュー（*.vercel.app）は検索に出さない
const isProduction = process.env.VERCEL_ENV === "production" || !process.env.VERCEL_ENV;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: SITE_NAME, template: `%s | ${SITE_NAME}` },
  description: SITE_DESCRIPTION,
  openGraph: {
    siteName: SITE_NAME,
    locale: "ja_JP",
    type: "website",
    // 記事のページは記事のイラストで上書きする。それ以外（トップ・一覧など）はロゴの画像
    images: [{ url: "/brand/og-default.png", width: 1200, height: 630, alt: SITE_NAME }],
  },
  twitter: { card: "summary_large_image", ...(process.env.X_HANDLE ? { site: `@${process.env.X_HANDLE}` } : {}) },
  alternates: { types: { "application/rss+xml": "/feed/" } },
  robots: isProduction ? undefined : { index: false, follow: false },
  // 旧サイト（WordPress）と同じ Search Console の所有確認。消すと所有権が外れる
  verification: { google: process.env.GOOGLE_SITE_VERIFICATION ?? "dRHy88305ZXsuaKiznuQc8E5XSS-M9_dDEGpy0guzYA" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  // 旧サイトと同じ Google アナリティクス（GA4）。本番だけで計測し、試験用の URL では送らない
  const gaId = process.env.VERCEL_ENV === "production" ? (process.env.NEXT_PUBLIC_GA_ID ?? "G-RZ8W5348KE") : undefined;
  return (
    <html lang="ja" className={`${sans.variable} ${serif.variable}`}>
      <body>
        <SiteHeader />

        {children}

        <SiteFooter />

        {gaId && (
          <>
            <script async src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`} />
            <script
              dangerouslySetInnerHTML={{
                __html: `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${gaId}');`,
              }}
            />
          </>
        )}
      </body>
    </html>
  );
}
