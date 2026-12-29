import Link from "next/link";
import { countries, cutoff, topicCategories, termLabel } from "@/lib/content";
import { FEATURES_PATH, firstFeatureAt } from "@/lib/features";
import { NavLink, TimedNavLink, Today } from "./SiteHeaderClient";
import { Promo } from "./Promo";

// 旧サイト（sea-biz-daily テーマ）と同じヘッダー：日付の帯、ロゴと検索窓、国のタブ、分野のタブ、大相撲のバナー
export function SiteHeader() {
  return (
    <>
      <div className="databar">
        <div className="wrap">
          <Today />
          <span className="note">現地報道と公的統計から、日本のビジネスパーソンに有益な情報をピックアップしています</span>
          <nav className="links" aria-label="サイトの案内">
            <NavLink href="/companies/">企業図鑑</NavLink>
            <NavLink href="/glossary/">用語集</NavLink>
            <NavLink href="/newsletter/">ニュースレター</NavLink>
            <NavLink href="/request/">ご要望</NavLink>
          </nav>
        </div>
      </div>
      <header className="masthead">
        <div className="wrap">
          <p className="title is-logo">
            <Link href="/">
              <img src="/brand/logo.png" alt="東南アジア経済新聞" width={1000} height={284} />
            </Link>
          </p>
          <span className="tagline">東南アジアのビジネスニュースを日本語で</span>
          <form className="sbd-search" role="search" action="/search/">
            <div className="sbd-search-box">
              <span className="sbd-search-icon" aria-hidden>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
                  <circle cx="11" cy="11" r="7" />
                  <path d="m20 20-3.5-3.5" />
                </svg>
              </span>
              <label className="screen-reader-text" htmlFor="sbd-q">記事を検索</label>
              <input type="search" id="sbd-q" name="q" placeholder="キーワードで探す" />
              <span className="sbd-search-sep" />
              <span className="sbd-search-pick">
                <select name="country" aria-label="国で絞る" defaultValue="">
                  <option value="">国：すべて</option>
                  {countries.map((c) => (
                    <option key={c.slug} value={c.slug}>{c.name}</option>
                  ))}
                </select>
              </span>
              <span className="sbd-search-sep is-cat" />
              <span className="sbd-search-pick is-cat">
                <select name="category" aria-label="カテゴリーで絞る" defaultValue="">
                  <option value="">カテゴリー：すべて</option>
                  {topicCategories.map((c) => (
                    <option key={c.slug} value={c.slug}>{termLabel(c)}</option>
                  ))}
                </select>
              </span>
              <button type="submit">検索</button>
            </div>
          </form>
        </div>
      </header>
      <nav className="tabs" aria-label="国">
        <div className="wrap">
          <NavLink href="/" exact>総合</NavLink>
          {countries.map((c) => (
            <NavLink key={c.slug} href={`/category/${c.slug}/`}>{c.name}</NavLink>
          ))}
          {/* 特集は、最初の特集の公開時刻から出す。公開を止めているあいだ（PUBLISH_PAUSE）は時計では出さない */}
          {firstFeatureAt !== null && (
            <TimedNavLink href={FEATURES_PATH} live={cutoff() >= firstFeatureAt} from={process.env.PUBLISH_PAUSE ? null : firstFeatureAt}>
              特集
            </TimedNavLink>
          )}
          <NavLink href="/japan-companies/">日本企業ニュース</NavLink>
          <NavLink href="/trade-shows/">展示会</NavLink>
          <NavLink href="/tag/company-interview/" className="tab-partner">提携先を探す</NavLink>
          <NavLink href="/novel/" className="tab-novel">小説</NavLink>
        </div>
      </nav>
      <nav className="tabs tabs-genre" aria-label="分野">
        <div className="wrap">
          {topicCategories.map((c) => (
            <NavLink key={c.slug} href={`/category/${c.slug}/`}>{termLabel(c)}</NavLink>
          ))}
        </div>
      </nav>
      <Promo slot="top" />
    </>
  );
}

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="row">
          {countries.map((c) => (
            <Link key={c.slug} href={`/category/${c.slug}/`}>{c.name}</Link>
          ))}
        </div>
        <p>本紙は自社取材を行わず、現地報道と公的統計をAIを用いて日本語で編集して伝えています。記事にはすべて出典を明記しています。</p>
        <p className="legal">
          <Link href="/about/">運営者情報・編集方針</Link>
          <Link href="/privacy/">プライバシーポリシー</Link>
          <Link href="/contact/">お問い合わせ</Link>
          <Link href="/feed/">RSS</Link>
          <a href="https://x.com/aseankeizai" target="_blank" rel="noopener">X</a>
        </p>
        <p>&copy; 2026 東南アジア経済新聞 ／ 運営：株式会社VRICreatives</p>
      </div>
    </footer>
  );
}
