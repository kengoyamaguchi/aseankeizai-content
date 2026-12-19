import Link from "next/link";
import { countries, publishedArticles, type Article } from "@/lib/content";
import { articlePath, clip, formatMd } from "@/lib/site";
import { ArticleList, EntryMeta, Thumb } from "./ArticleList";
import { Sidebar } from "./Sidebar";
import { NovelBanner } from "./novel/NovelBanner";

// トップページ（総合の1ページ目）。旧サイトと同じ3つの区画：
//   トップニュース … 最新1本を大きく、続く4本を小さく
//   国別ニュース   … 6か国の箱。それぞれ最新1本（写真付き）と見出し3本
//   その他のニュース … 上に出していない新しい順の10本
// 同じ記事を2度出さない
export function FrontPage() {
  const all = publishedArticles().filter((a) => a.country); // まとめ記事（国なし）はトップに出さない
  const used = new Set<string>();
  const take = (list: Article[], n: number) => {
    const out = list.filter((a) => !used.has(a.slug)).slice(0, n);
    out.forEach((a) => used.add(a.slug));
    return out;
  };
  const [lead, ...subs] = take(all, 5);
  const boxes = countries.map((c) => ({ c, items: take(all.filter((a) => a.country === c.name), 4) }));
  const latest = take(all, 10);

  return (
    <main className="wrap has-side">
      <div className="main-col">
        {lead && (
          <section className="fp-top" aria-label="トップニュース">
            <h2 className="fp-head"><span>トップニュース</span></h2>
            <article className="fp-lead">
              <Thumb a={lead} className="fp-lead-thumb" eager />
              <div className="fp-lead-body">
                <EntryMeta a={lead} />
                <h3><Link href={articlePath(lead.slug)}>{lead.title}</Link></h3>
                <p className="summary">{clip(lead.lead, 120)}</p>
              </div>
            </article>
            <div className="fp-subs">
              {subs.map((a) => (
                <article key={a.slug} className="fp-sub">
                  <Thumb a={a} className="fp-sub-thumb" />
                  <div className="fp-sub-body">
                    <EntryMeta a={a} />
                    <h3><Link href={articlePath(a.slug)}>{a.title}</Link></h3>
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}

        <NovelBanner />

        <section className="fp-countries" aria-label="国別ニュース">
          <h2 className="fp-head"><span>国別ニュース</span></h2>
          <div className="fp-grid">
            {boxes.map(({ c, items: [top, ...rest] }) => (
              <div key={c.slug} className="fp-box">
                <div className="fp-box-head">
                  <Link href={`/category/${c.slug}/`}>{c.name}</Link>
                  <Link className="fp-more" href={`/category/${c.slug}/`}>一覧へ</Link>
                </div>
                {top && (
                  <Link className="fp-box-top" href={articlePath(top.slug)}>
                    <span className="fp-box-thumb">
                      {top.heroImage && <img src={top.heroImage} alt="" width={1200} height={630} loading="lazy" decoding="async" />}
                    </span>
                    <span className="fp-box-title">{top.title}</span>
                  </Link>
                )}
                <ul className="fp-box-list">
                  {rest.map((a) => (
                    <li key={a.slug}>
                      <Link href={articlePath(a.slug)}>{a.title}</Link>
                      <span className="time">{formatMd(a.publishAt)}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section className="fp-latest" aria-label="その他のニュース">
          <h2 className="fp-head"><span>その他のニュース</span></h2>
          <ArticleList articles={latest} adAt={3} />
        </section>
        <p className="fp-next">
          <Link href="/page/2/">過去の記事を新着順で見る</Link>
        </p>
      </div>
      <Sidebar />
    </main>
  );
}
