import { cleanLegacyHtml } from "@/lib/sanitize";
import type { WpPage } from "@/lib/pages";

/** 旧サイトの固定ページを、新サイトの枠の中にそのまま表示する */
export function WpPageView({ page, children }: { page: WpPage; children?: React.ReactNode }) {
  return (
    <div className="container" style={{ padding: "24px 16px 64px" }}>
      <main className="prose wp-page">
        <h1 className="page-title">{page.title}</h1>
        <div dangerouslySetInnerHTML={{ __html: cleanLegacyHtml(page.html) }} />
        {children}
      </main>
    </div>
  );
}
