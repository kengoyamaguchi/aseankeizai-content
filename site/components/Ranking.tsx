import ranking from "@/generated/ranking.json";
import { articleBySlug, type Article } from "@/lib/content";
import { articlePath, formatMd } from "@/lib/site";
import { RankingTabs } from "./RankingTabs";

// 「よく読まれている記事」。旧サイトが WordPress の中で数えていた閲覧数の、最後の集計（legacy/ranking.json）を出す。
// 新サイトで閲覧数を数えるようになったら、ここを差し替える
const WINDOWS = [
  { key: "day", label: "24時間" },
  { key: "week", label: "週間" },
  { key: "month", label: "月間" },
] as const;

function list(key: string): Article[] {
  const slugs = (ranking.lists as Record<string, string[]>)[key] ?? [];
  return slugs
    .map((s) => articleBySlug(s))
    .filter((r) => r.article && r.state === "visible")
    .map((r) => r.article!);
}

export function Ranking() {
  return (
    <section className="ranking">
      <div className="ranking-head">
        <h2>よく読まれている記事</h2>
        <span className="ranking-time">{ranking.updated}</span>
      </div>
      <RankingTabs windows={WINDOWS.map((w) => ({ key: w.key, label: w.label }))}>
        {WINDOWS.map((w, wi) => (
          <ol key={w.key} className={`ranking-list${wi === 0 ? "" : " is-hidden"}`} data-win={w.key}>
            {list(w.key).map((a, i) => (
              <li key={a.slug}>
                <span className="rank">{String(i + 1).padStart(2, "0")}</span>
                <span className="rank-body">
                  <a href={articlePath(a.slug)}>{a.title}</a>
                  <span className="rank-meta">
                    {[a.country, a.category, formatMd(a.publishAt)].filter(Boolean).join("　")}
                  </span>
                </span>
              </li>
            ))}
          </ol>
        ))}
      </RankingTabs>
    </section>
  );
}
