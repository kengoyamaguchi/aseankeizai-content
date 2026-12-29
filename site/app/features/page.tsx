import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { featureDate, featurePagePath, featurePath, FEATURES_PATH, liveFeatures } from "@/lib/features";
import { SITE_NAME } from "@/lib/site";

// 公開時刻を過ぎた特集は、次の作り直し（最大5分）で出る
export const revalidate = 300;

const DESCRIPTION = "東南アジアの経済と暮らしを、お題ごとに掘り下げます。不定期で公開します。";

export function generateMetadata(): Metadata {
  const [latest] = liveFeatures();
  if (!latest) return {};
  return {
    title: "特集",
    description: DESCRIPTION,
    alternates: { canonical: FEATURES_PATH },
    openGraph: {
      title: "特集",
      description: DESCRIPTION,
      url: FEATURES_PATH,
      images: latest.og ? [{ url: latest.og, width: 1200, height: 630, alt: latest.title }] : undefined,
    },
  };
}

/** 特集の一覧。小説のトップと同じく、最新の特集を大きく、その下に題名を並べる */
export default function FeaturesIndex() {
  const features = liveFeatures();
  // 公開した特集がまだ無いあいだは、ページごと出さない
  if (features.length === 0) notFound();
  const latest = features[0];
  return (
    <main className="wrap ft-in">
      <nav className="breadcrumb" aria-label="パンくず">
        <Link href="/">{SITE_NAME}</Link> › 特集
      </nav>
      <header className="novel-hub-head">
        <h1>特集</h1>
        <p>{DESCRIPTION}</p>
      </header>

      <section className="novel-feature" aria-label="最新の特集">
        <Link href={featurePath(latest)} className="novel-feature-cover" tabIndex={-1} aria-hidden>
          <div className="fc fc-cover" style={latest.cover ? { backgroundImage: `url(${latest.cover})` } : undefined}>
            <div>
              <p>特集</p>
              <strong>
                {(latest.coverTitle ?? [latest.title]).map((t) => <span key={t}>{t}</span>)}
              </strong>
            </div>
          </div>
        </Link>
        <div className="novel-feature-body">
          <p className="novel-kicker">最新の特集{latest.kicker && `　${latest.kicker}`}　{featureDate(latest)}公開</p>
          <h2>
            <Link href={featurePath(latest)}>
              {(latest.titleParts ?? [latest.title]).map((t) => <span key={t}>{t}</span>)}
            </Link>
          </h2>
          <p className="novel-catch">{latest.sub}</p>
          <p>{latest.lead}</p>
          {latest.note && <p>{latest.note}</p>}
          <div className="novel-actions">
            <Link href={featurePath(latest)} className="novel-btn novel-btn-main">特集を読む</Link>
          </div>
          <nav className="fl-ctry" aria-label={latest.pagesLabel ?? "この特集の記事"}>
            {latest.pages.map((p) => (
              <Link key={p.slug} href={featurePagePath(latest, p)}>{p.label}</Link>
            ))}
          </nav>
        </div>
      </section>
      {latest.cover && <p className="ft-credit">イラスト：AIで作成</p>}

      <section className="novel-more">
        <h2 className="fp-head"><span>特集一覧</span></h2>
        <ul className="novel-cards">
          {features.map((f) => (
            <li key={f.slug}>
              <Link href={featurePath(f)}>
                {f.cover && <img className="fc-img" src={f.cover} alt="" width={800} height={1200} loading="lazy" />}
                <span className="novel-card-title">{f.title}</span>
                <span className="novel-card-meta">{featureDate(f)}</span>
              </Link>
            </li>
          ))}
          <li className="novel-card-soon"><span className="novel-card-title">次の特集</span><span className="novel-card-meta">準備中</span></li>
        </ul>
      </section>
    </main>
  );
}
