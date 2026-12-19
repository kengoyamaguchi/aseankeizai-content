import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ContinueLink } from "@/components/novel/ContinueLink";
import { Promo } from "@/components/Promo";
import { episodeLabel, freeEpisodes, novelPath, pagePath, requiredStep, volumes, workBySlug, works } from "@/lib/novels";
import { absoluteUrl, SITE_NAME } from "@/lib/site";

export const dynamicParams = false;
export function generateStaticParams() {
  return works.map((w) => ({ work: w.slug }));
}

type Props = { params: Promise<{ work: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const w = workBySlug((await params).work);
  if (!w) return {};
  const description = w.synopsis.join("").slice(0, 120);
  return {
    title: `${w.title}（全${w.episodes.length}話）`,
    description,
    alternates: { canonical: novelPath(w) },
    openGraph: { type: "book", title: w.title, description, url: novelPath(w), images: w.banner ? [{ url: w.banner, width: 1200, height: 630, alt: w.title }] : undefined },
  };
}

export default async function WorkPage({ params }: Props) {
  const w = workBySlug((await params).work);
  if (!w) notFound();
  const labels = Object.fromEntries(w.episodes.map((e) => [e.file, episodeLabel(e)]));
  const vols = volumes(w);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Book",
    name: w.title,
    description: w.synopsis.join(""),
    url: absoluteUrl(novelPath(w)),
    image: w.cover ? absoluteUrl(w.cover) : undefined,
    inLanguage: "ja",
    genre: "ビジネス小説",
    publisher: { "@type": "Organization", name: SITE_NAME },
    numberOfPages: w.episodes.reduce((n, e) => n + e.pages.length, 0),
  };

  return (
    <main className="wrap">
      <nav className="breadcrumb" aria-label="パンくず">
        <Link href="/">{SITE_NAME}</Link> › <Link href="/novel/">小説</Link> › {w.title}
      </nav>
      <section className="novel-feature novel-work-head">
        <div className="novel-feature-cover">{w.cover && <img src={w.cover} alt={`${w.title}の表紙`} width={800} height={1200} />}</div>
        <div className="novel-feature-body">
          <p className="novel-kicker">ビジネス小説　全{vols.length}巻・{w.episodes.length}話{w.sponsor && `　提供：${w.sponsor.name}`}</p>
          <h1>{w.title}</h1>
          <p className="novel-catch">{w.catch}</p>
          {w.synopsis.map((s) => <p key={s}>{s}</p>)}
          <div className="novel-actions">
            <ContinueLink work={w.slug} labels={labels} firstHref={pagePath(w, w.episodes[0])} className="novel-btn novel-btn-main" showProgress total={w.episodes.length} />
          </div>
          <p className="novel-band-note">
            第{freeEpisodes(w).length}話までは登録なしで読めます。その先は無料のメール登録で、第2巻の最終話からは3つの質問に答えると、最後まで読めます。
          </p>
        </div>
      </section>

      <div className="novel-work-grid">
        <div className="main-col">
          <section className="novel-toc">
            <h2 className="fp-head"><span>目次</span></h2>
            {vols.map((v) => (
              <details key={v.volume} className="novel-vol" open={v.volume === 1}>
                <summary>
                  <span className="novel-vol-title">第{v.volume}巻　{v.title}</span>
                  <span className="novel-vol-meta">全{v.episodes.length}話</span>
                </summary>
                {v.synopsis && <p className="novel-vol-synopsis">{v.synopsis}</p>}
                <ol>
                  {v.episodes.map((e) => {
                    const lock = requiredStep(w, e, e.pages.length) > 0;
                    return (
                      <li key={e.file}>
                        <Link href={pagePath(w, e)}>
                          <span className="novel-ep-no">第{e.episode}話</span>
                          <span className="novel-ep-title">{e.title}</span>
                          {lock && <span className="novel-lock" title="メール登録で読めます"><LockIcon />登録</span>}
                        </Link>
                      </li>
                    );
                  })}
                </ol>
              </details>
            ))}
          </section>
        </div>
        <aside className="sidebar novel-side">
          <section className="novel-chars">
            <h2 className="fp-head"><span>登場人物</span></h2>
            <dl>
              {w.characters.map((c) => (
                <div key={c.name}>
                  <dt>{c.name}{c.kana && <span className="novel-kana">（{c.kana}）</span>}</dt>
                  <dd>{c.note}</dd>
                </div>
              ))}
            </dl>
          </section>
          <Promo slot="article-side" />
          <p className="novel-fiction">{w.fiction}</p>
        </aside>
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </main>
  );
}

function LockIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden>
      <rect x="5" y="11" width="14" height="10" rx="1" />
      <path d="M8 11V7a4 4 0 0 1 8 0v4" />
    </svg>
  );
}
