import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { tradeShowById, tradeShows } from "@/lib/events";
import { SITE_URL } from "@/lib/site";

export function generateStaticParams() {
  return tradeShows.map((e) => ({ id: e.id }));
}

type Props = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const e = tradeShowById((await params).id);
  return e ? { title: `${e.name}（${e.start}）`, description: e.lead, alternates: { canonical: `/trade-shows/${e.id}/` } } : {};
}

export default async function Page({ params }: Props) {
  const e = tradeShowById((await params).id);
  if (!e) notFound();
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Event",
    name: e.name,
    startDate: e.start,
    endDate: e.end ?? e.start,
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    location: { "@type": "Place", name: e.venue ?? e.city, address: e.city },
    organizer: e.organizer ? { "@type": "Organization", name: e.organizer } : undefined,
    url: `${SITE_URL}/trade-shows/${e.id}/`,
    description: e.lead,
  };
  return (
    <div className="container" style={{ padding: "24px 16px 64px" }}>
      <main className="prose article">
        <h1>{e.name}</h1>
        <p className="lead">{e.lead}</p>
        <dl>
          <dt>会期</dt><dd>{e.start}{e.end && e.end !== e.start && `〜${e.end}`}</dd>
          {e.venue && (<><dt>会場</dt><dd>{e.city}・{e.venue}</dd></>)}
          {e.organizer && (<><dt>主催</dt><dd>{e.organizer}</dd></>)}
          {e.field && (<><dt>分野</dt><dd>{e.field}</dd></>)}
          {e.admission && (<><dt>来場</dt><dd>{e.admission}</dd></>)}
        </dl>
        {e.overview?.map((p, i) => <p key={i}>{p}</p>)}
        {e.sources && (
          <section className="sources">
            <h2>出典</h2>
            <ul>{e.sources.map((s) => <li key={s.url}><a href={s.url} rel="nofollow noopener" target="_blank">{s.title ?? s.name}</a></li>)}</ul>
          </section>
        )}
      </main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </div>
  );
}
