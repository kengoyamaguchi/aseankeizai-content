import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { EntryMeta, Thumb } from "@/components/ArticleList";
import { ShareButtons } from "@/components/novel/ShareButtons";
import { articleBySlug, type Article } from "@/lib/content";
import { featureBySlug, featureDate, featurePagePath, featurePath, FEATURES_PATH, isLive, liveFeatures } from "@/lib/features";
import { cleanFeatureHtml } from "@/lib/sanitize";
import { absoluteUrl, articlePath, PUBLISHER, SITE_NAME, SITE_URL } from "@/lib/site";

// 公開時刻を過ぎた特集は、次の作り直し（最大5分）で出る
export const revalidate = 300;
// 公開した特集だけをビルド時に作る。公開前の特集は、公開後の最初のアクセスで作る（特集のトップと同じ）
export const dynamicParams = true;
export function generateStaticParams() {
  return liveFeatures().flatMap((f) => f.pages.map((p) => ({ feature: f.slug, page: p.slug })));
}

type Props = { params: Promise<{ feature: string; page: string }> };

async function find(params: Props["params"]) {
  const { feature, page } = await params;
  const f = featureBySlug(feature);
  const i = f ? f.pages.findIndex((p) => p.slug === page) : -1;
  // 公開前の特集は 404
  if (!f || i < 0 || !isLive(f)) return null;
  return { f, p: f.pages[i], i };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const hit = await find(params);
  if (!hit) return {};
  const { f, p } = hit;
  const title = `${p.label}　${p.title}｜${f.title}`;
  const url = featurePagePath(f, p);
  return {
    title,
    description: p.summary,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      title,
      description: p.summary,
      url,
      images: p.hero ? [{ url: p.hero, width: 1200, height: 630, alt: p.heroAlt ?? p.title }] : undefined,
      siteName: SITE_NAME,
      locale: "ja_JP",
      publishedTime: f.publishAt,
    },
  };
}

/** 見出しを読点で折り返す（「5%成長の陰で、／通貨と政権が揺れた」） */
function TitleParts({ text }: { text: string }) {
  const at = text.indexOf("、");
  if (at < 0) return <>{text}</>;
  return (
    <>
      <span>{text.slice(0, at + 1)}</span>
      <span>{text.slice(at + 1)}</span>
    </>
  );
}

/** 特集の各ページ。本文は features/<特集>/pages/<ページ>.html */
export default async function FeaturePageView({ params }: Props) {
  const hit = await find(params);
  if (!hit) notFound();
  const { f, p, i } = hit;
  const unit = f.pageUnit ?? "記事";
  const prev = f.pages[(i + f.pages.length - 1) % f.pages.length];
  const next = f.pages[(i + 1) % f.pages.length];
  // 下に並べる本紙の記事。取り下げた記事と予約中の記事は出さない
  const related = p.related
    .map((slug) => articleBySlug(slug))
    .filter((r) => r.state === "visible")
    .map((r) => r.article as Article);
  const url = featurePagePath(f, p);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: `${p.label}　${p.title}`,
    description: p.summary,
    image: p.hero ? [absoluteUrl(p.hero)] : undefined,
    datePublished: f.publishAt,
    mainEntityOfPage: absoluteUrl(url),
    isPartOf: { "@type": "CreativeWorkSeries", name: f.title, url: absoluteUrl(featurePath(f)) },
    author: { "@type": "Organization", name: SITE_NAME, url: `${SITE_URL}/about/` },
    publisher: { "@type": "NewsMediaOrganization", name: SITE_NAME, url: `${SITE_URL}/`, parentOrganization: { "@type": "Organization", name: PUBLISHER } },
    inLanguage: "ja",
  };
  return (
    <main className="wrap has-side ft-in ft-art">
      <div className="main-col">
        <nav className="breadcrumb" aria-label="パンくず">
          <Link href="/">{SITE_NAME}</Link> › <Link href={FEATURES_PATH}>特集</Link> › <Link href={featurePath(f)}>{f.title}</Link> › {p.label}
        </nav>
        <article className="article">
          <h1><TitleParts text={p.title} /></h1>
          <p className="byline">
            <span className="country">{p.label}</span>
            <time dateTime={f.publishAt}>{featureDate(f)}</time>
          </p>
          {p.hero && <img className="hero" src={p.hero} alt={p.heroAlt ?? ""} width={1200} height={630} />}
          {p.hero && <p className="hero-note">イラスト：AIで作成</p>}
          <div className="body" dangerouslySetInnerHTML={{ __html: cleanFeatureHtml(p.html) }} />
          <ShareButtons url={absoluteUrl(url)} text={`${p.label}　${p.title}｜${f.title}｜${SITE_NAME}`} label="この記事を共有する" />
        </article>

        {related.length > 0 && (
          <section className="related" aria-label="関連ニュース">
            <h2 className="related-head">{p.label}の関連ニュース</h2>
            <ul className="stream">
              {related.map((a) => (
                <li key={a.slug}>
                  <Thumb a={a} className="thumb" />
                  <div className="entry-body">
                    <EntryMeta a={a} />
                    <h3><Link href={articlePath(a.slug)}>{a.title}</Link></h3>
                  </div>
                </li>
              ))}
            </ul>
          </section>
        )}

        {f.pages.length > 1 && (
          <nav className="ft-pn" aria-label="特集の前後の記事">
            <Link href={featurePagePath(f, prev)}><small>前の{unit}</small>{prev.label}</Link>
            <Link href={featurePagePath(f, next)}><small>次の{unit}</small>{next.label}</Link>
          </nav>
        )}
      </div>

      <aside className="sidebar ft-side">
        <h2>この特集の記事</h2>
        {f.pages.map((d) => (
          <Link key={d.slug} href={featurePagePath(f, d)} aria-current={d.slug === p.slug ? "page" : undefined}>
            <small>{d.label}</small>
            {d.title}
          </Link>
        ))}
        <Link className="ft-go" href={featurePath(f)}>特集のトップへ</Link>
      </aside>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </main>
  );
}
