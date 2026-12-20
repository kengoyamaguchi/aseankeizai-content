import type { Metadata } from "next";
import Link from "next/link";
import { JapanNewsList } from "@/components/JapanNewsList";
import { Sidebar } from "@/components/Sidebar";
import {
  CORNERS, filterJapanNews, JAPAN_NEWS_NAME, JAPAN_NEWS_PATH, JN_COUNTRIES, publishedJapanNews,
} from "@/lib/japan-news";

const PER_PAGE = 40;

type Props = { searchParams: Promise<{ corner?: string; country?: string; page?: string }> };

export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
  const sp = await searchParams;
  const filtered = Boolean(sp.corner || sp.country || (sp.page && sp.page !== "1"));
  return {
    title: `${JAPAN_NEWS_NAME}：日本企業の東南アジアでの動き`,
    description: "日本企業・自治体の東南アジアでの進出・出資・提携、東南アジアからの訪日客向けの取り組み、東南アジア出身人材の受け入れを、プレスリリースと開示に基づいて事実だけで伝えます。",
    alternates: { canonical: JAPAN_NEWS_PATH },
    // 絞り込み・2ページ目以降は検索に出さない（同じ内容のページが増えるため）
    robots: filtered ? { index: false, follow: true } : undefined,
  };
}

function href(corner?: string, country?: string, page?: number) {
  const q = new URLSearchParams();
  if (corner) q.set("corner", corner);
  if (country) q.set("country", country);
  if (page && page > 1) q.set("page", String(page));
  const s = q.toString();
  return s ? `${JAPAN_NEWS_PATH}?${s}` : JAPAN_NEWS_PATH;
}

export default async function Page({ searchParams }: Props) {
  const sp = await searchParams;
  const corner = CORNERS.some((c) => c.slug === sp.corner) ? sp.corner : undefined;
  const country = JN_COUNTRIES.some((c) => c.slug === sp.country) ? sp.country : undefined;
  const all = publishedJapanNews();
  const hits = filterJapanNews(all, corner, country);
  const pages = Math.max(1, Math.ceil(hits.length / PER_PAGE));
  const page = Math.min(pages, Math.max(1, Number.parseInt(sp.page ?? "1", 10) || 1));
  const items = hits.slice((page - 1) * PER_PAGE, page * PER_PAGE);
  // 件のある国だけを絞り込みに出す
  const usedCountries = JN_COUNTRIES.filter((c) => all.some((n) => n.countries.includes(c.name)));

  return (
    <main className="wrap has-side">
      <div className="main-col">
        <div className="section-head">
          <h2>{JAPAN_NEWS_NAME}</h2>
          <span className="meta">
            {page > 1 && `${page}ページ目 ／ `}
            {corner || country ? `${hits.length.toLocaleString()}件（全${all.length.toLocaleString()}件）` : `全${all.length.toLocaleString()}件`}
          </span>
        </div>
        <p className="jn-intro">
          日本の企業・自治体の東南アジアに関わる動きを、プレスリリース・適時開示・公式発表だけを情報源に、事実のみで毎日お伝えします。解説や評価は加えません。
        </p>
        <nav className="jn-filter" aria-label="区分で絞る">
          <span className="label">区分</span>
          <Link href={href(undefined, country)} className={!corner ? "is-current" : undefined}>すべて</Link>
          {CORNERS.map((c) => (
            <Link key={c.slug} href={href(c.slug, country)} className={corner === c.slug ? "is-current" : undefined}>
              {c.name}
            </Link>
          ))}
        </nav>
        {usedCountries.length > 1 && (
          <nav className="jn-filter" aria-label="国で絞る">
            <span className="label">国</span>
            <Link href={href(corner, undefined)} className={!country ? "is-current" : undefined}>すべて</Link>
            {usedCountries.map((c) => (
              <Link key={c.slug} href={href(corner, c.slug)} className={country === c.slug ? "is-current" : undefined}>
                {c.name}
              </Link>
            ))}
          </nav>
        )}
        {items.length === 0 ? (
          <p className="empty">{all.length === 0 ? "近日、掲載を始めます。" : "該当する件はありません。"}</p>
        ) : (
          <JapanNewsList items={items} />
        )}
        {pages > 1 && (
          <nav className="pager" aria-label="ページ送り">
            {page > 1 && <Link className="page-numbers" href={href(corner, country, page - 1)}>« 前へ</Link>}
            <span className="page-numbers current" aria-current="page">{page} / {pages}</span>
            {page < pages && <Link className="page-numbers" href={href(corner, country, page + 1)}>次へ »</Link>}
          </nav>
        )}
      </div>
      <Sidebar japanNews={false} />
    </main>
  );
}
