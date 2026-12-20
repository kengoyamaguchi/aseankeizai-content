import Link from "next/link";
import { formatMd } from "@/lib/site";
import { JAPAN_NEWS_NAME, JAPAN_NEWS_PATH, japanNewsPath, publishedJapanNews } from "@/lib/japan-news";

const SHOW = 8;

/** 右の列の「日本企業ニュース」の新着（旧「よく読まれている記事」の枠）。5分ごとの作り直しで入れ替わる */
export function JapanNewsBox() {
  const items = publishedJapanNews().slice(0, SHOW);
  return (
    <section className="jnews">
      <div className="jnews-head">
        <h2>
          <Link href={JAPAN_NEWS_PATH}>{JAPAN_NEWS_NAME}</Link>
        </h2>
        <span className="jnews-note">プレスリリース・開示から</span>
      </div>
      {items.length === 0 ? (
        <p className="jnews-empty">日本企業の東南アジアでの動きを、発表に基づいて毎日お届けします。</p>
      ) : (
        <ul className="jnews-list">
          {items.map((n) => (
            <li key={n.slug}>
              <span className="jnews-meta">
                <span className="time">{formatMd(n.publishAt)}</span>
                <span className="country">{n.countries[0]}</span>
                <span>{n.corner}</span>
              </span>
              <Link className="jnews-title" href={japanNewsPath(n.slug)}>
                {n.title}
              </Link>
            </li>
          ))}
        </ul>
      )}
      <Link className="jnews-more" href={JAPAN_NEWS_PATH}>
        一覧を見る →
      </Link>
    </section>
  );
}
