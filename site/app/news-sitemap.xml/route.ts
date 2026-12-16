import { publishedArticles } from "@/lib/content";
import { absoluteUrl, articlePath, SITE_NAME } from "@/lib/site";

export const revalidate = 300;

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/** Google ニュース用。直近48時間の記事だけを載せる */
export function GET() {
  const since = Date.now() - 48 * 3600_000;
  const urls = publishedArticles()
    .filter((a) => Date.parse(a.publishAt) >= since)
    .map(
      (a) =>
        `<url><loc>${absoluteUrl(articlePath(a.slug))}</loc><news:news><news:publication><news:name>${SITE_NAME}</news:name><news:language>ja</news:language></news:publication><news:publication_date>${a.publishAt}</news:publication_date><news:title>${esc(a.title)}</news:title></news:news></url>`,
    )
    .join("");
  const xml = `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:news="http://www.google.com/schemas/sitemap-news/0.9">${urls}</urlset>`;
  return new Response(xml, { headers: { "content-type": "application/xml; charset=utf-8" } });
}
