import Link from "next/link";
import { Promo } from "./Promo";
import { SubscribeForm } from "./SubscribeForm";
import { countries, publishedArticles } from "@/lib/content";
import { articlePath } from "@/lib/site";

/** サイドバー：PR 枠、購読欄、国別の最新 */
export function Sidebar() {
  const latest = publishedArticles();
  return (
    <aside className="sidebar">
      <Promo slot="sidebar" />
      <SubscribeForm compact />
      {countries.map((c) => {
        const top = latest.filter((a) => a.country === c.name).slice(0, 3);
        if (top.length === 0) return null;
        return (
          <section key={c.slug}>
            <h2>
              <Link href={`/category/${c.slug}/`}>{c.name}</Link>
            </h2>
            <ul style={{ paddingLeft: 18, fontSize: 14 }}>
              {top.map((a) => (
                <li key={a.slug}>
                  <Link href={articlePath(a.slug)}>{a.title}</Link>
                </li>
              ))}
            </ul>
          </section>
        );
      })}
    </aside>
  );
}
