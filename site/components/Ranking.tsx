import legacy from "@/generated/ranking.json";
import { articleBySlug, type Article } from "@/lib/content";
import { articlePath, formatMd, formatMdHm } from "@/lib/site";
import { topViewed, type RankWindow } from "@/lib/views";
import { RankingTabs } from "./RankingTabs";

// 「よく読まれている記事」。記事ページの閲覧数（lib/views.ts）で、5分ごとに並べ替わる。
// 数え始めて間もなく、ある期間の記事が足りないときは、旧サイトの最後の集計で残りを埋める
const WINDOWS: { key: RankWindow; label: string }[] = [
  { key: "day", label: "24時間" },
  { key: "week", label: "週間" },
  { key: "month", label: "月間" },
];
const SHOW = 10;

function visible(slugs: string[]): Article[] {
  const seen = new Set<string>();
  const out: Article[] = [];
  for (const s of slugs) {
    if (seen.has(s)) continue;
    seen.add(s);
    const r = articleBySlug(s);
    if (r.article && r.state === "visible") out.push(r.article);
    if (out.length >= SHOW) break;
  }
  return out;
}

export async function Ranking() {
  const live = await topViewed();
  const old = legacy.lists as Record<string, string[]>;
  const lists = WINDOWS.map((w) => visible([...(live?.lists[w.key].map((r) => r.slug) ?? []), ...(old[w.key] ?? [])]));
  const updated = live ? `${formatMdHm(live.updatedAt)} 更新` : legacy.updated;
  return (
    <section className="ranking">
      <div className="ranking-head">
        <h2>よく読まれている記事</h2>
        <span className="ranking-time">{updated}</span>
      </div>
      <RankingTabs windows={WINDOWS}>
        {WINDOWS.map((w, wi) => (
          <ol key={w.key} className={`ranking-list${wi === 0 ? "" : " is-hidden"}`} data-win={w.key}>
            {lists[wi].map((a, i) => (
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
