import { ArticleList } from "@/components/ArticleList";
import { Sidebar } from "@/components/Sidebar";
import { SubscribeForm } from "@/components/SubscribeForm";
import { publishedArticles, PAGE_SIZE } from "@/lib/content";
import { SITE_NAME, SITE_URL, PUBLISHER } from "@/lib/site";

// 5分ごとに作り直す。その時点で公開時刻を過ぎた記事だけが出る
export const revalidate = 300;

export default function Home() {
  const articles = publishedArticles().slice(0, PAGE_SIZE * 2);
  const jsonLd = [
    { "@context": "https://schema.org", "@type": "WebSite", name: SITE_NAME, url: `${SITE_URL}/`,
      potentialAction: { "@type": "SearchAction", target: `${SITE_URL}/search/?q={q}`, "query-input": "required name=q" } },
    { "@context": "https://schema.org", "@type": "NewsMediaOrganization", name: SITE_NAME, url: `${SITE_URL}/`,
      parentOrganization: { "@type": "Organization", name: PUBLISHER } },
  ];
  return (
    <div className="container layout">
      <main>
        <h1 className="page-title">新着ニュース</h1>
        <ArticleList articles={articles} />
        <div style={{ marginTop: 32 }}>
          <SubscribeForm />
        </div>
      </main>
      <Sidebar />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </div>
  );
}
