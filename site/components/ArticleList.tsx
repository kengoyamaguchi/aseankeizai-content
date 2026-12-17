import Link from "next/link";
import type { Article } from "@/lib/content";
import { articlePath, clip, formatMdHm } from "@/lib/site";
import { Promo } from "./Promo";

/** 記事の日時・国・分野（旧サイトの .entry-meta） */
export function EntryMeta({ a, time = true }: { a: Article; time?: boolean }) {
  return (
    <div className="entry-meta">
      {time && <span className="time">{formatMdHm(a.publishAt)}</span>}
      {a.country && <span className="country">{a.country}</span>}
      {a.category && <span className="cat">{a.category}</span>}
    </div>
  );
}

/** 一覧のアイキャッチ（記事のイラスト。旧記事は見出しの画像） */
export function Thumb({ a, className, eager = false }: { a: Article; className: string; eager?: boolean }) {
  if (!a.heroImage) return null;
  return (
    <Link className={className} href={articlePath(a.slug)} tabIndex={-1} aria-hidden>
      <img src={a.heroImage} alt="" width={1200} height={630} loading={eager ? undefined : "lazy"} decoding="async" />
    </Link>
  );
}

/**
 * 記事の一覧（旧サイトの .stream）。見出しの左端をそろえ、アイキャッチは右に置く。
 * adAt を渡すと、その位置にスマホだけで見える大相撲のバナーを挟む（サイドバーが下に回る幅だけ）
 */
export function ArticleList({ articles, adAt }: { articles: Article[]; adAt?: number }) {
  return (
    <ul className="stream">
      {articles.map((a, i) => (
        <ListItem key={a.slug} a={a} ad={adAt === i} />
      ))}
    </ul>
  );
}

function ListItem({ a, ad }: { a: Article; ad: boolean }) {
  return (
    <>
      {ad && (
        <li className="sumo-ad-li">
          <Promo slot="feed" />
        </li>
      )}
      <li>
        <Thumb a={a} className="thumb" />
        <div className="entry-body">
          <EntryMeta a={a} />
          <h3>
            <Link href={articlePath(a.slug)}>{a.title}</Link>
          </h3>
          {a.lead && <p className="summary">{clip(a.lead)}</p>}
        </div>
      </li>
    </>
  );
}

export function Pager({ base, page, pages }: { base: string; page: number; pages: number }) {
  if (pages <= 1) return null;
  const href = (n: number) => (n === 1 ? base : `${base}page/${n}/`);
  // 旧サイトと同じ形：前後と、今のページの前後2つ・最初・最後
  const nums = [...new Set([1, page - 2, page - 1, page, page + 1, page + 2, pages])]
    .filter((n) => n >= 1 && n <= pages)
    .sort((x, y) => x - y);
  return (
    <nav className="pager" aria-label="ページ送り">
      {page > 1 && <Link className="page-numbers" href={href(page - 1)}>« 前へ</Link>}
      {nums.map((n, i) => (
        <span key={n} style={{ display: "contents" }}>
          {i > 0 && n - nums[i - 1] > 1 && <span className="page-numbers dots">…</span>}
          {n === page ? (
            <span className="page-numbers current" aria-current="page">{n}</span>
          ) : (
            <Link className="page-numbers" href={href(n)}>{n}</Link>
          )}
        </span>
      ))}
      {page < pages && <Link className="page-numbers" href={href(page + 1)}>次へ »</Link>}
    </nav>
  );
}
