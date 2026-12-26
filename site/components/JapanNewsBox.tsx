import Link from "next/link";
import { formatMd } from "@/lib/site";
import {
  JAPAN_NEWS_NAME, JAPAN_NEWS_PATH, type JapanNews, japanNewsPath, publishedJapanNews,
} from "@/lib/japan-news";
import { popularJapanNews } from "@/lib/japan-news-ranking";

const SHOW = 8; // 人気がまだ無いときの新着の件数
const SHOW_POPULAR = 5;

function Items({ items, ranked = false }: { items: JapanNews[]; ranked?: boolean }) {
  const List = ranked ? "ol" : "ul";
  return (
    <List className={ranked ? "jnews-list is-ranked" : "jnews-list"}>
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
    </List>
  );
}

/** 右の列の「日本企業ニュース」。よく読まれている件と新着。5分ごとの作り直しで入れ替わる */
export async function JapanNewsBox() {
  const popular = await popularJapanNews(SHOW_POPULAR);
  const shown = new Set(popular.map((n) => n.slug));
  // 同じ件を2回並べない
  const latest = publishedJapanNews()
    .filter((n) => !shown.has(n.slug))
    .slice(0, popular.length > 0 ? 5 : SHOW);
  return (
    <section className="jnews">
      <div className="jnews-head">
        <h2>
          <Link href={JAPAN_NEWS_PATH}>{JAPAN_NEWS_NAME}</Link>
        </h2>
        <span className="jnews-note">プレスリリース・開示から</span>
      </div>
      {popular.length > 0 && (
        <>
          <h3 className="jnews-sub">よく読まれている</h3>
          <Items items={popular} ranked />
          {latest.length > 0 && <h3 className="jnews-sub">新着</h3>}
        </>
      )}
      {latest.length > 0 && <Items items={latest} />}
      {popular.length + latest.length === 0 && (
        <p className="jnews-empty">日本企業の東南アジアでの動きを、発表に基づいて毎日お届けします。</p>
      )}
      <Link className="jnews-more" href={JAPAN_NEWS_PATH}>
        一覧を見る →
      </Link>
    </section>
  );
}

/** 日本企業ニュースの一覧ページの右の列。新着は本文に並ぶので、人気だけを出す */
export async function JapanNewsPopularBox() {
  const popular = await popularJapanNews(SHOW_POPULAR);
  if (popular.length === 0) return null;
  return (
    <section className="jnews">
      <div className="jnews-head">
        <h2>よく読まれている{JAPAN_NEWS_NAME}</h2>
      </div>
      <Items items={popular} ranked />
    </section>
  );
}
