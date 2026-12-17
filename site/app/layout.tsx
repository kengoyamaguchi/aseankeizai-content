import type { Metadata } from "next";
import Link from "next/link";
import { Noto_Sans_JP, Noto_Serif_JP } from "next/font/google";
import { countries, termLabel, topicCategories } from "@/lib/content";
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/site";
import { Promo } from "@/components/Promo";
import "./globals.css";

// next/font はビルド時にフォントを取り込み、サイト自身から配る（外部のフォント配信に頼らない）
const sans = Noto_Sans_JP({ variable: "--font-sans", weight: ["400", "500", "700"], preload: false });
const serif = Noto_Serif_JP({ variable: "--font-serif", weight: ["700"], preload: false });

// プレビュー（*.vercel.app）は検索に出さない
const isProduction = process.env.VERCEL_ENV === "production" || !process.env.VERCEL_ENV;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: SITE_NAME, template: `%s | ${SITE_NAME}` },
  description: SITE_DESCRIPTION,
  openGraph: { siteName: SITE_NAME, locale: "ja_JP", type: "website" },
  twitter: { card: "summary_large_image" },
  alternates: { types: { "application/rss+xml": "/feed/" } },
  robots: isProduction ? undefined : { index: false, follow: false },
  verification: process.env.GOOGLE_SITE_VERIFICATION
    ? { google: process.env.GOOGLE_SITE_VERIFICATION }
    : undefined,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  const gaId = process.env.NEXT_PUBLIC_GA_ID;
  return (
    <html lang="ja" className={`${sans.variable} ${serif.variable}`}>
      <body>
        <header className="site-header">
          <div className="container">
            <div className="top">
              <Link href="/" className="site-title">
                {SITE_NAME}
              </Link>
              <form action="/search/" className="search" role="search">
                <input type="search" name="q" placeholder="記事を検索" aria-label="記事を検索" />
                <button type="submit">検索</button>
              </form>
            </div>
            <nav className="nav" aria-label="国">
              <Link href="/">総合</Link>
              {countries.map((c) => (
                <Link key={c.slug} href={`/category/${c.slug}/`}>
                  {c.name}
                </Link>
              ))}
              <Link href="/category/weekly/">週間まとめ</Link>
              <Link href="/companies/">企業図鑑</Link>
              <Link href="/glossary/">用語集</Link>
              <Link href="/trade-shows/">展示会</Link>
              <Link href="/newsletter/">ニュースレター</Link>
              <Link href="/request/">ご要望</Link>
            </nav>
            <nav className="nav sub" aria-label="分野">
              {topicCategories.map((c) => (
                <Link key={c.slug} href={`/category/${c.slug}/`}>
                  {termLabel(c)}
                </Link>
              ))}
            </nav>
          </div>
        </header>

        {children}

        <Promo slot="mobile-bottom" />

        <footer className="site-footer">
          <div className="container">
            <nav>
              <Link href="/about/">運営者情報・編集方針</Link>
              <Link href="/privacy/">プライバシーポリシー</Link>
              <Link href="/contact/">お問い合わせ</Link>
              <Link href="/feed/">RSS</Link>
            </nav>
            <p>
              当サイトは自社取材を行わず、現地報道と公的統計をもとに AI で編集しています。全記事に出典を明記しています。
            </p>
            <p>© {SITE_NAME}</p>
          </div>
        </footer>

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
