import Link from "next/link";
import type { Article } from "@/lib/content";
import { categorySlug, countrySlug } from "@/lib/content";
import { articlePath, formatDay, formatTime } from "@/lib/site";
import styles from "./ui.module.css";

/** 新着の時系列リスト（時刻・国・見出し・要約）。日が変わるところに日付の見出しを入れる */
export function ArticleList({ articles, showLead = true }: { articles: Article[]; showLead?: boolean }) {
  const days = articles.map((a) => formatDay(a.publishAt));
  return (
    <ol className={styles.list}>
      {articles.map((a, i) => {
        const dayHeader = i === 0 || days[i] !== days[i - 1] ? days[i] : null;
        return (
          <li key={a.slug}>
            {dayHeader && <div className={styles.dayHeader}>{dayHeader}</div>}
            <article className={styles.item}>
              <time dateTime={a.publishAt} className={styles.time}>
                {formatTime(a.publishAt)}
              </time>
              <div>
                {(a.country || a.category) && (
                  <Link
                    href={`/category/${a.country ? countrySlug(a.country) : categorySlug(a.category)}/`}
                    className={styles.country}
                  >
                    {a.country ?? a.category}
                  </Link>
                )}
                <h2 className={styles.itemTitle}>
                  <Link href={articlePath(a.slug)}>{a.title}</Link>
                </h2>
                {showLead && <p className={styles.itemLead}>{a.lead}</p>}
              </div>
            </article>
          </li>
        );
      })}
    </ol>
  );
}

export function Pager({ base, page, pages }: { base: string; page: number; pages: number }) {
  if (pages <= 1) return null;
  const href = (n: number) => (n === 1 ? base : `${base}page/${n}/`);
  return (
    <nav className={styles.pager} aria-label="ページ送り">
      {page > 1 && <Link href={href(page - 1)}>← 新しい記事</Link>}
      <span>
        {page} / {pages}
      </span>
      {page < pages && <Link href={href(page + 1)}>前の記事 →</Link>}
    </nav>
  );
}
