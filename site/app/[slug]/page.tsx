import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { EntryMeta } from "@/components/ArticleList";
import { DataBox } from "@/components/DataChart";
import { Promo } from "@/components/Promo";
import { Sidebar } from "@/components/Sidebar";
import { ShareButtons } from "@/components/novel/ShareButtons";
import { SubscribeForm } from "@/components/SubscribeForm";
import { ViewBeacon } from "@/components/ViewBeacon";
import { articleBySlug, categorySlug, countrySlug, recentSlugs, relatedArticles } from "@/lib/content";
import { cleanArticleHtml, cleanLegacyHtml } from "@/lib/sanitize";
import { absoluteUrl, articlePath, formatDateTime, PUBLISHER, SITE_NAME, SITE_URL } from "@/lib/site";

// 公開時刻を過ぎた予約記事は、次の作り直し（最大5分）で表示に替わる
export const revalidate = 300;
// 直近30日はビルド時に作り、それより前は初回アクセスで作る
export const dynamicParams = true;
export function generateStaticParams() {
  return recentSlugs(30).map((slug) => ({ slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const { article: a, state } = articleBySlug(decodeURIComponent(slug));
  if (!a || state !== "visible") return {};
  const url = articlePath(a.slug);
  return {
    title: a.seoTitle || a.title,
    description: a.seoDescription,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      title: a.seoTitle || a.title,
      description: a.seoDescription,
      url,
      // X・Facebook などで共有したときの画像。記事のイラストが無ければサイトのロゴ画像
      images: [{ url: a.heroImage ?? "/brand/og-default.png", width: 1200, height: 630, alt: a.title }],
      siteName: SITE_NAME,
      locale: "ja_JP",
      publishedTime: a.publishAt,
      modifiedTime: a.updatedAt,
    },
  };
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  const { article: a, state } = articleBySlug(decodeURIComponent(slug));
  // 予約中・取り下げ（withdrawn）・存在しない記事は 404。
  // 410 を返すには全リクエストで proxy を通す必要があり、配信の費用が増えるため使わない
  if (!a || state !== "visible") notFound();

  const related = relatedArticles(a);
  const cSlug = countrySlug(a.country);
  const kSlug = categorySlug(a.category);
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "NewsArticle",
      headline: a.title,
      description: a.seoDescription,
      image: a.heroImage ? [absoluteUrl(a.heroImage)] : undefined,
      datePublished: a.publishAt,
      dateModified: a.updatedAt ?? a.publishAt,
      mainEntityOfPage: absoluteUrl(articlePath(a.slug)),
      articleSection: [a.country, a.category].filter(Boolean),
      keywords: a.tags.join(","),
      author: { "@type": "Organization", name: SITE_NAME, url: `${SITE_URL}/about/` },
      publisher: {
        "@type": "NewsMediaOrganization",
        name: SITE_NAME,
        url: `${SITE_URL}/`,
        parentOrganization: { "@type": "Organization", name: PUBLISHER },
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: SITE_NAME, item: `${SITE_URL}/` },
        ...(a.country
          ? [{ "@type": "ListItem", position: 2, name: a.country, item: absoluteUrl(`/category/${cSlug}/`) }]
          : []),
        { "@type": "ListItem", position: a.country ? 3 : 2, name: a.title },
      ],
    },
  ];

  return (
    <main className="wrap has-side">
      <div className="main-col">
        <article className="article">
          <nav className="breadcrumb" aria-label="パンくず">
            <Link href="/">{SITE_NAME}</Link>
            {a.country && (
              <>
                {" › "}
                <Link href={`/category/${cSlug}/`}>{a.country}</Link>
              </>
            )}
            {a.category && kSlug && (
              <>
                {" › "}
                <Link href={`/category/${kSlug}/`}>{a.category}</Link>
              </>
            )}
          </nav>
          <h1>{a.title}</h1>
          <p className="byline">
            {a.country && <span className="country">{a.country}</span>}
            {a.category && `${a.category} `}
            <time dateTime={a.publishAt}>{formatDateTime(a.publishAt)}</time>
            {a.updatedAt && <span className="updated">更新 {formatDateTime(a.updatedAt)}</span>}
            {a.articleType !== "news" && <span className="updated">{a.articleType === "analysis" ? "解説" : "基礎解説"}</span>}
          </p>
          {/* 旧記事のアイキャッチは見出しを書いた画像なので出さない。新しい記事はイラストを出す */}
          {a.heroImage && !a.legacy && <img className="hero" src={a.heroImage} alt="" width={1200} height={630} />}
          {a.heroImage?.includes("/images/canva/") && !a.legacy && <p className="hero-note">イラスト：AIで作成</p>}
          {a.legacy ? (
            // 旧サイトの記事は、リード・含意・出典まで WordPress の本文に入っている
            <div className="body legacy" dangerouslySetInnerHTML={{ __html: cleanLegacyHtml(a.bodyHtml) }} />
          ) : (
            <>
              <p className="lead">{a.lead}</p>
              <section className="summary">
                <h2>要点</h2>
                <div dangerouslySetInnerHTML={{ __html: cleanArticleHtml(a.summaryHtml) }} />
              </section>
              <DataBox article={a} />
              <div className="body" dangerouslySetInnerHTML={{ __html: cleanArticleHtml(a.bodyHtml) }} />
            </>
          )}

          {/* 旧サイトと同じく、本文のあとに購読の呼びかけと VRITIMES のバナー */}
          <SubscribeForm
            cta
            defaultCountry={cSlug}
            title={a.country ? `${a.country}のニュースを、毎朝メールで` : "東南アジアのニュースを、毎朝メールで"}
            lead={`この記事のような${a.country ?? "東南アジア"}のビジネスニュースを、日本語で無料でお届けします。毎朝か週1回か、国やカテゴリーも選べます。`}
          />
          <Promo slot="article-inline" />

          {a.corrections && a.corrections.length > 0 && (
            <section className="corrections">
              <h2>訂正</h2>
              <ul>
                {a.corrections.map((c, i) => (
                  <li key={i}>
                    {c.date}：{c.text}
                  </li>
                ))}
              </ul>
            </section>
          )}

          {a.sources.length > 0 && (
          <section className="sources">
            <h2>出典</h2>
            <ul>
              {a.sources.map((s) => (
                <li key={s.url}>
                  {s.name}「
                  <a href={s.url} rel="nofollow noopener" target="_blank">
                    {s.title}
                  </a>
                  」{s.date && `（${s.date}）`}
                </li>
              ))}
            </ul>
          </section>
          )}

          <ul className="tags">
            {a.tags.map((t) => (
              <li key={t}>
                <Link href={`/tag/${encodeURIComponent(t)}/`}>{t}</Link>
              </li>
            ))}
          </ul>

          <ShareButtons url={absoluteUrl(articlePath(a.slug))} text={`${a.title}｜${SITE_NAME}`} label="この記事を共有する" />
        </article>

        {related.length > 0 && (
          <section className="related">
            <h2 className="related-head">あわせて読みたい</h2>
            <ul className="related-list">
              {related.map((r) => (
                <li key={r.slug}>
                  <Link href={articlePath(r.slug)}>
                    <EntryMeta a={r} />
                    <span className="related-title">{r.title}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>
      <Sidebar variant="article" />
      <ViewBeacon slug={a.slug} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </main>
  );
}
