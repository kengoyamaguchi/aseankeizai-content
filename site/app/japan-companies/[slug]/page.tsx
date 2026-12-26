import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JapanNewsMeta } from "@/components/JapanNewsList";
import { Sidebar } from "@/components/Sidebar";
import { ViewBeacon } from "@/components/ViewBeacon";
import {
  JAPAN_NEWS_NAME, JAPAN_NEWS_PATH, japanNewsBySlug, japanNewsPath, placeLabel, publishedJapanNews,
  relatedJapanNews, SOURCE_KIND_LABEL,
} from "@/lib/japan-news";
import { absoluteUrl, PUBLISHER, SITE_NAME, SITE_URL } from "@/lib/site";

// 公開時刻を過ぎた予約の件は、次の作り直し（最大5分）で表示に替わる
export const revalidate = 300;
export const dynamicParams = true;
export function generateStaticParams() {
  return publishedJapanNews().slice(0, 200).map((n) => ({ slug: n.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const n = japanNewsBySlug(decodeURIComponent((await params).slug));
  if (!n) return {};
  const description = n.body.slice(0, 120);
  return {
    title: n.title,
    description,
    alternates: { canonical: japanNewsPath(n.slug) },
    openGraph: {
      type: "article",
      title: n.title,
      description,
      url: japanNewsPath(n.slug),
      images: [{ url: "/brand/og-default.png", width: 1200, height: 630, alt: n.title }],
      siteName: SITE_NAME,
      locale: "ja_JP",
      publishedTime: n.publishAt,
    },
  };
}

export default async function Page({ params }: Props) {
  const n = japanNewsBySlug(decodeURIComponent((await params).slug));
  if (!n) notFound();
  const related = relatedJapanNews(n);
  const facts: [string, string | undefined][] = [
    ["企業・団体", n.ticker ? `${n.company}（証券コード ${n.ticker}）` : n.company],
    ["区分", `${n.corner}・${n.kind}`],
    ["国・地域", placeLabel(n)],
    ["業種", n.industry],
    ["金額", n.amount],
    ["発表日", n.announcedAt.replace(/^(\d{4})-0?(\d+)-0?(\d+)$/, "$1年$2月$3日")],
    ["開始・完了の予定", n.startAt],
  ];
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "NewsArticle",
      headline: n.title,
      description: n.body.slice(0, 120),
      datePublished: n.publishAt,
      mainEntityOfPage: absoluteUrl(japanNewsPath(n.slug)),
      articleSection: [JAPAN_NEWS_NAME, n.corner, ...n.countries],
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
        { "@type": "ListItem", position: 2, name: JAPAN_NEWS_NAME, item: absoluteUrl(JAPAN_NEWS_PATH) },
        { "@type": "ListItem", position: 3, name: n.title },
      ],
    },
  ];

  return (
    <main className="wrap has-side">
      <div className="main-col">
        <article className="article">
          <nav className="breadcrumb" aria-label="パンくず">
            <Link href="/">{SITE_NAME}</Link>
            {" › "}
            <Link href={JAPAN_NEWS_PATH}>{JAPAN_NEWS_NAME}</Link>
          </nav>
          <h1>{n.title}</h1>
          <JapanNewsMeta n={n} />
          <div className="body">
            <p className="lead">{n.body}</p>
          </div>
          <table className="jn-facts">
            <tbody>
              {facts
                .filter(([, v]) => v)
                .map(([k, v]) => (
                  <tr key={k}>
                    <th scope="row">{k}</th>
                    <td>{v}</td>
                  </tr>
                ))}
            </tbody>
          </table>
          <section className="sources">
            <h2>出典</h2>
            <ul>
              {n.sources.map((s) => (
                <li key={s.url}>
                  {s.name}「
                  <a href={s.url} rel="nofollow noopener" target="_blank">
                    {s.title}
                  </a>
                  」（{SOURCE_KIND_LABEL[s.kind]}、{s.date}）
                </li>
              ))}
            </ul>
          </section>
          <p className="jn-note">
            {JAPAN_NEWS_NAME}は、企業・団体のプレスリリース、適時開示、公式発表の内容を、事実のみ要約して掲載しています。解説・評価は加えていません。内容の詳細は出典をご確認ください。
          </p>
        </article>

        {related.length > 0 && (
          <section className="related">
            <h2 className="related-head">関連する日本企業ニュース</h2>
            <ul className="related-list">
              {related.map((r) => (
                <li key={r.slug}>
                  <Link href={japanNewsPath(r.slug)}>
                    <JapanNewsMeta n={r} />
                    <span className="related-title">{r.title}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>
      <Sidebar variant="article" />
      <ViewBeacon slug={n.slug} kind="japan" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </main>
  );
}
