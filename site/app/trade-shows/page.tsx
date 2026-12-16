import type { Metadata } from "next";
import Link from "next/link";
import { countries } from "@/lib/content";
import { tradeShows } from "@/lib/events";
import { jstDateKey } from "@/lib/site";

export const revalidate = 3600;
export const metadata: Metadata = { title: "東南アジアの展示会カレンダー", alternates: { canonical: "/trade-shows/" } };

export default function Page() {
  const today = jstDateKey(new Date());
  const upcoming = tradeShows.filter((e) => (e.end ?? e.start) >= today);
  const nameOf = (slug: string) => countries.find((c) => c.slug === slug)?.name ?? slug;
  return (
    <div className="container" style={{ padding: "24px 16px 64px" }}>
      <main>
        <h1 className="page-title">東南アジアの展示会カレンダー</h1>
        <p>これから開かれる展示会 {upcoming.length} 件。日程は主催者・会場の発表に基づきます。</p>
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 14 }}>
          <thead>
            <tr style={{ textAlign: "left", borderBottom: "2px solid var(--navy)" }}>
              <th>会期</th><th>国・都市</th><th>展示会</th><th>分野</th>
            </tr>
          </thead>
          <tbody>
            {upcoming.map((e) => (
              <tr key={e.id} style={{ borderBottom: "1px solid var(--line)" }}>
                <td style={{ whiteSpace: "nowrap", padding: "8px 8px 8px 0" }}>{e.start}{e.end && e.end !== e.start ? `〜${e.end.slice(5)}` : ""}</td>
                <td>{nameOf(e.country)}{e.city && `・${e.city}`}</td>
                <td><Link href={`/trade-shows/${e.id}/`}>{e.name}</Link></td>
                <td>{e.field}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </main>
    </div>
  );
}
