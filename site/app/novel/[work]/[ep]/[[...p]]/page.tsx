import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { EntryMeta } from "@/components/ArticleList";
import { NovelGate } from "@/components/novel/NovelGate";
import { ReaderTracker } from "@/components/novel/ReaderTracker";
import { ShareButtons } from "@/components/novel/ShareButtons";
import { Promo } from "@/components/Promo";
import {
  episodeLabel, episodeOf, excerpt, gateAt, nextPage, novelPath, pagePath, prevPage, relatedNews, requiredStep,
  volumes, workBySlug, works, type Episode, type Work,
} from "@/lib/novels";
import { absoluteUrl, articlePath, SITE_NAME } from "@/lib/site";

// 全ページをビルドのときに作る（156ページ）。登録が要るページも枠だけを作り、本文は API から渡す
export const dynamicParams = false;
export function generateStaticParams() {
  return works.flatMap((w) =>
    w.episodes.flatMap((e) => e.pages.map((_, i) => ({ work: w.slug, ep: e.file, p: i === 0 ? [] : [String(i + 1)] }))),
  );
}

type Props = { params: Promise<{ work: string; ep: string; p?: string[] }> };

async function resolve(params: Props["params"]) {
  const { work, ep, p } = await params;
  const w = workBySlug(work);
  const e = w && episodeOf(w, ep);
  if (!w || !e || (p && p.length > 1)) return null;
  const page = p?.length ? Number(p[0]) : 1;
  if (!Number.isInteger(page) || page < 1 || page > e.pages.length) return null;
  return { w, e, page };
}

const pageTitle = (w: Work, e: Episode, page: number) =>
  `${e.title}${e.pages.length > 1 ? `（${page}/${e.pages.length}）` : ""}｜${episodeLabel(e)}｜${w.title}`;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const r = await resolve(params);
  if (!r) return {};
  const { w, e, page } = r;
  const gated = requiredStep(w, e, page) > 0;
  const description = gated ? w.synopsis[0].slice(0, 120) : excerpt(e.pages[page - 1], 110);
  return {
    title: pageTitle(w, e, page),
    description,
    alternates: { canonical: pagePath(w, e, page) },
    // 登録が要るページは本文が無いので、検索には出さない（リンクはたどってよい）
    robots: gated ? { index: false, follow: true } : undefined,
    openGraph: {
      type: "article",
      title: `${episodeLabel(e)} ${e.title}｜${w.title}`,
      description,
      url: pagePath(w, e),
      images: w.banner ? [{ url: w.banner, width: 1200, height: 630, alt: w.title }] : undefined,
    },
  };
}

export default async function EpisodePage({ params }: Props) {
  const r = await resolve(params);
  if (!r) notFound();
  const { w, e, page } = r;

  const need = requiredStep(w, e, page);
  const next = nextPage(w, e, page);
  const prev = prevPage(w, e, page);
  const last = page === e.pages.length;
  const vol = volumes(w).find((v) => v.volume === e.volume)!;
  const g1 = gateAt(w, e, page)?.step === 1 ? gateAt(w, e, page) : undefined;
  const g2 = gateAt(w, e, page)?.step === 2 ? gateAt(w, e, page) : undefined;
  const base1 = w.gates.find((g) => g.step === 1);
  const news = last ? relatedNews(e) : null;
  const href = (x: { e: Episode; page: number }) => pagePath(w, x.e, x.page);
  const nextLabel = next ? (next.e === e ? `次のページへ（${next.page}/${e.pages.length}）` : `次の話へ：${next.e.title}`) : null;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Chapter",
    name: `${episodeLabel(e)} ${e.title}`,
    url: absoluteUrl(pagePath(w, e, page)),
    position: w.episodes.indexOf(e) + 1,
    isPartOf: { "@type": "Book", name: w.title, url: absoluteUrl(novelPath(w)) },
    isAccessibleForFree: need === 0,
    inLanguage: "ja",
  };

  return (
    <main className="wrap has-side novel-reader">
      <div className="main-col">
        <article className="novel-page" id="novel-body">
          <nav className="breadcrumb" aria-label="パンくず">
            <Link href="/">{SITE_NAME}</Link> › <Link href="/novel/">小説</Link> › <Link href={novelPath(w)}>{w.title}</Link> › {episodeLabel(e)}
          </nav>
          <header className="novel-page-head">
            <p className="novel-kicker">
              <Link href={novelPath(w)}>{w.title}</Link>　第{e.volume}巻　{e.volumeTitle}
            </p>
            <h1>第{e.episode}話　{e.title}</h1>
            {e.pages.length > 1 && (
              <div className="novel-pages-meter">
                <span className="novel-pages-count">{page} / {e.pages.length}ページ</span>
                <span className="novel-pages-bar" aria-hidden>
                  {e.pages.map((_, i) => <span key={i} className={i < page ? "is-on" : ""} />)}
                </span>
              </div>
            )}
          </header>

          {e.episode === 1 && page === 1 && vol.recap && (
            <details className="novel-recap" open>
              <summary>前巻までのあらすじ</summary>
              <p>{vol.recap}</p>
            </details>
          )}
          {e.episode === 1 && page === 1 && vol.synopsis && (
            <p className="novel-vol-lead">{`第${vol.volume}巻「${vol.title}」　`}{vol.synopsis}</p>
          )}

          {need === 0 ? (
            <div className="novel-text" dangerouslySetInnerHTML={{ __html: e.pages[page - 1] }} />
          ) : (
            <NovelGate
              work={w.slug}
              ep={e.file}
              page={page}
              need={need as 1 | 2}
              hook={g1?.hook ?? "ここから先は、登録した方だけが読めます。"}
              button={g1?.button ?? base1?.button ?? "続きを読む"}
              hook2={g2?.hook ?? "ここから先は、3つの質問に答えた方が読めます。"}
              button2={g2?.button ?? "続きを読む"}
              returnTo={pagePath(w, e, page)}
            />
          )}
          <span id="novel-end" aria-hidden />

          <nav className="novel-pager" aria-label="ページ送り">
            {prev ? <Link href={href(prev)} className="novel-btn" rel="prev">前へ</Link> : <span className="novel-btn is-off">前へ</span>}
            {next ? (
              <Link href={href(next)} className="novel-btn novel-btn-main" rel="next" data-novel-next={`${next.e.file}/${next.page}`}>{nextLabel}</Link>
            ) : (
              <Link href={novelPath(w)} className="novel-btn novel-btn-main">目次へ戻る</Link>
            )}
          </nav>
          {e.pages.length > 1 && (
            <nav className="novel-pagenums" aria-label="ページ">
              {e.pages.map((_, i) =>
                i + 1 === page ? (
                  <span key={i} aria-current="page">{i + 1}</span>
                ) : (
                  <Link key={i} href={pagePath(w, e, i + 1)}>{i + 1}</Link>
                ),
              )}
            </nav>
          )}

          <Promo slot="article-inline" />

          {last && (
            <section className="novel-after">
              {!next && <p className="novel-end-note">『{w.title}』はここで終わりです。最後までお読みいただき、ありがとうございました。</p>}
              <ShareButtons url={absoluteUrl(pagePath(w, e))} text={`${w.title} ${episodeLabel(e)}「${e.title}」｜${SITE_NAME}`} />
              {news && news.articles.length > 0 && (
                <section className="novel-news">
                  <h2>この話の舞台をニュースで読む（{news.country}）</h2>
                  <ul>
                    {news.articles.map((a) => (
                      <li key={a.slug}>
                        <Link href={articlePath(a.slug)} data-novel-news="1">
                          <EntryMeta a={a} />
                          <span>{a.title}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                  <p className="novel-news-more">
                    <Link href="/glossary/" data-novel-news="1">用語集で、ビジネスの言葉を調べる</Link>
                  </p>
                </section>
              )}
            </section>
          )}
          <p className="novel-fiction">{w.fiction}</p>
        </article>

        {/* スマホでは画面の下に「前へ」「次へ」を固定する */}
        <div className="novel-sticky" aria-hidden>
          {prev ? <Link href={href(prev)} tabIndex={-1}>前へ</Link> : <span className="is-off">前へ</span>}
          <span className="novel-sticky-count">{e.pages.length > 1 ? `${page}/${e.pages.length}` : ""}</span>
          {next ? <Link href={href(next)} tabIndex={-1} className="is-main" data-novel-next={`${next.e.file}/${next.page}`}>{next.e === e ? "次へ" : "次の話へ"}</Link> : <Link href={novelPath(w)} tabIndex={-1} className="is-main">目次へ</Link>}
        </div>
      </div>

      <aside className="sidebar novel-side">
        <section className="novel-side-work">
          <Link href={novelPath(w)} className="novel-side-cover">
            {w.thumb && <img src={w.thumb} alt="" width={800} height={800} loading="lazy" />}
          </Link>
          <div>
            <p className="novel-side-title"><Link href={novelPath(w)}>{w.title}</Link></p>
            <p className="novel-side-meta">全{w.episodes.length}話。読んだ位置は自動で残ります。</p>
          </div>
        </section>
        <section className="novel-side-toc">
          <h2>第{vol.volume}巻　{vol.title}</h2>
          <ol>
            {vol.episodes.map((x) => (
              <li key={x.file} className={x === e ? "is-current" : undefined}>
                <Link href={pagePath(w, x)} aria-current={x === e ? "page" : undefined}>
                  第{x.episode}話　{x.title}
                </Link>
              </li>
            ))}
          </ol>
          <Link href={novelPath(w)} className="novel-side-all">全巻の目次</Link>
        </section>
        <Promo slot="article-side" />
        <Promo slot="sp-bottom" />
      </aside>
      <ReaderTracker work={w.slug} ep={e.file} page={page} pages={e.pages.length} gated={need > 0} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </main>
  );
}
