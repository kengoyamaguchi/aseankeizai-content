import { HomeList } from "@/components/HomeList";
import { PUBLISHER, SITE_NAME, SITE_URL } from "@/lib/site";

// 5分ごとに作り直す。その時点で公開時刻を過ぎた記事だけが出る
export const revalidate = 300;

export default function Home() {
  const jsonLd = [
    { "@context": "https://schema.org", "@type": "WebSite", name: SITE_NAME, url: `${SITE_URL}/`,
      potentialAction: { "@type": "SearchAction", target: `${SITE_URL}/search/?q={q}`, "query-input": "required name=q" } },
    { "@context": "https://schema.org", "@type": "NewsMediaOrganization", name: SITE_NAME, url: `${SITE_URL}/`,
      parentOrganization: { "@type": "Organization", name: PUBLISHER } },
  ];
  return (
    <HomeList page={1}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </HomeList>
  );
}
