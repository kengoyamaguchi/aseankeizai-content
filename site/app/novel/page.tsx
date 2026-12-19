import type { Metadata } from "next";
import Link from "next/link";
import { ContinueLink } from "@/components/novel/ContinueLink";
import { NovelStatus } from "@/components/novel/NovelStatus";
import { Promo } from "@/components/Promo";
import { SubscribeForm } from "@/components/SubscribeForm";
import { episodeLabel, freeEpisodes, novelPath, pagePath, volumes, works } from "@/lib/novels";
import { SITE_NAME } from "@/lib/site";

export const metadata: Metadata = {
  title: "小説",
  description: "東南アジアのビジネスの現場を描く小説を、無料で公開しています。",
  alternates: { canonical: "/novel/" },
};

export default function NovelHub() {
  return (
    <main className="wrap">
      <nav className="breadcrumb" aria-label="パンくず">
        <Link href="/">{SITE_NAME}</Link> › 小説
      </nav>
      <header className="novel-hub-head">
        <h1>小説</h1>
        <p>東南アジアのビジネスの現場を描く小説を、無料で公開しています。ニュースでは書けない、商談と決断の裏側を物語でお届けします。</p>
      </header>
      <NovelStatus />
      <Promo slot="top" />

      {works.map((w) => {
        const labels = Object.fromEntries(w.episodes.map((e) => [e.file, episodeLabel(e)]));
        return (
          <section key={w.slug} className="novel-feature">
            <Link href={novelPath(w)} className="novel-feature-cover" tabIndex={-1} aria-hidden>
              {w.cover && <img src={w.cover} alt="" width={800} height={1200} />}
            </Link>
            <div className="novel-feature-body">
              <p className="novel-kicker">全{volumes(w).length}巻・{w.episodes.length}話 公開中{w.sponsor && `　提供：${w.sponsor.name}`}</p>
              <h2><Link href={novelPath(w)}>{w.title}</Link></h2>
              <p className="novel-catch">{w.catch}</p>
              {w.synopsis.map((s) => <p key={s}>{s}</p>)}
              <p className="novel-band-note">第{freeEpisodes(w).length}話までは登録なしで、続きは無料のメール登録で読めます。</p>
              <div className="novel-actions">
                <ContinueLink work={w.slug} labels={labels} firstHref={pagePath(w, w.episodes[0])} className="novel-btn novel-btn-main" />
                <Link href={novelPath(w)} className="novel-btn">目次・登場人物</Link>
              </div>
            </div>
          </section>
        );
      })}

      <section className="novel-more">
        <h2 className="fp-head"><span>作品一覧</span></h2>
        <ul className="novel-cards">
          {works.map((w) => (
            <li key={w.slug}>
              <Link href={novelPath(w)}>
                {w.thumb && <img src={w.thumb} alt="" width={800} height={800} loading="lazy" />}
                <span className="novel-card-title">{w.title}</span>
                <span className="novel-card-meta">全{w.episodes.length}話</span>
              </Link>
            </li>
          ))}
          <li className="novel-card-soon"><span className="novel-card-title">次の作品</span><span className="novel-card-meta">準備中</span></li>
        </ul>
      </section>

      <div className="novel-hub-foot">
        <SubscribeForm title="新着ニュースをメールで" />
        <section className="novel-ads">
          <h2>広告・提供のご案内</h2>
          <p>読者は東南アジアに関心のある日本のビジネスパーソンです。作品への提供表示、各ページの広告枠、メール内の広告をご用意しています。</p>
          <Link href="/contact/" className="novel-btn">お問い合わせ</Link>
        </section>
      </div>
    </main>
  );
}
