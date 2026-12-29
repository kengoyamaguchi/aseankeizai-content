import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ShareButtons } from "@/components/novel/ShareButtons";
import { featureBySlug, featurePath, FEATURES_PATH, isLive, liveFeatures } from "@/lib/features";
import { cleanFeatureHtml } from "@/lib/sanitize";
import { absoluteUrl, PUBLISHER, SITE_NAME, SITE_URL } from "@/lib/site";

// 公開時刻を過ぎた特集は、次の作り直し（最大5分）で出る
export const revalidate = 300;
// 公開した特集だけをビルド時に作る。公開前の特集は作り置きせず、公開後の最初のアクセスで作る
// （作り置きすると、公開直後の最初の読者に「見つかりません」の古いページが出るため）
export const dynamicParams = true;
export function generateStaticParams() {
  return liveFeatures().map((f) => ({ feature: f.slug }));
}

type Props = { params: Promise<{ feature: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const f = featureBySlug((await params).feature);
  if (!f || !isLive(f)) return {};
  const title = `${f.title}　${f.sub}`;
  const description = f.lead.length > 120 ? `${f.lead.slice(0, 119)}…` : f.lead;
  return {
    title,
    description,
    alternates: { canonical: featurePath(f) },
    openGraph: {
      type: "article",
      title,
      description,
      url: featurePath(f),
      images: f.og ? [{ url: f.og, width: 1200, height: 630, alt: f.title }] : undefined,
      siteName: SITE_NAME,
      locale: "ja_JP",
      publishedTime: f.publishAt,
    },
  };
}

/** 特集のトップ。本文は features/<特集>/hub.html */
export default async function FeatureHub({ params }: Props) {
  const f = featureBySlug((await params).feature);
  // 公開前の特集は 404
  if (!f || !isLive(f)) notFound();
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: f.title,
    description: f.lead,
    image: f.og ? [absoluteUrl(f.og)] : undefined,
    datePublished: f.publishAt,
    mainEntityOfPage: absoluteUrl(featurePath(f)),
    author: { "@type": "Organization", name: SITE_NAME, url: `${SITE_URL}/about/` },
    publisher: { "@type": "NewsMediaOrganization", name: SITE_NAME, url: `${SITE_URL}/`, parentOrganization: { "@type": "Organization", name: PUBLISHER } },
    inLanguage: "ja",
  };
  return (
    <main className="wrap ft-in">
      <nav className="breadcrumb" aria-label="パンくず">
        <Link href="/">{SITE_NAME}</Link> › <Link href={FEATURES_PATH}>特集</Link> › {f.title}
      </nav>
      <div dangerouslySetInnerHTML={{ __html: cleanFeatureHtml(f.hubHtml) }} />
      <ShareButtons url={absoluteUrl(featurePath(f))} text={`${f.title}｜${SITE_NAME}`} label="この特集を共有する" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </main>
  );
}
