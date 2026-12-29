import Link from "next/link";
import { popularNews } from "@/lib/popular";
import { formatMd } from "@/lib/site";

/** 右の列の「よく読まれている記事」。全ニュース（日本企業ニュースを含む）の直近7日の閲覧数の順。数分おきに入れ替わる */
export async function PopularBox() {
  const items = await popularNews(10);
  if (items.length === 0) return null;
  return (
    <section className="jnews">
      <div className="jnews-head">
        <h2>よく読まれている記事</h2>
        <span className="jnews-note">直近7日</span>
      </div>
      <ol className="jnews-list is-ranked">
        {items.map((n) => (
          <li key={n.href}>
            <span className="jnews-meta">
              <span className="time">{formatMd(n.publishAt)}</span>
              {n.country && <span className="country">{n.country}</span>}
              {n.section && <span>{n.section}</span>}
            </span>
            <Link className="jnews-title" href={n.href}>
              {n.title}
            </Link>
          </li>
        ))}
      </ol>
    </section>
  );
}
