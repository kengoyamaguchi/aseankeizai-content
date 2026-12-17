import { publishedArticles } from "@/lib/content";
import { absoluteUrl, articlePath, SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/site";

export const revalidate = 300;

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/** RSS 2.0。WordPress と同じ /feed/ で新着30本を出す */
export function GET() {
  const items = publishedArticles()
    .slice(0, 30)
    .map((a) => {
      const url = absoluteUrl(articlePath(a.slug));
      return `<item><title>${esc(a.title)}</title><link>${url}</link><guid isPermaLink="true">${url}</guid><pubDate>${new Date(a.publishAt).toUTCString()}</pubDate>${[a.country, a.category].filter(Boolean).map((c) => `<category>${esc(c as string)}</category>`).join("")}<description>${esc(a.lead)}</description></item>`;
    })
    .join("");
  const xml = `<?xml version="1.0" encoding="UTF-8"?><rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom"><channel><title>${SITE_NAME}</title><link>${SITE_URL}/</link><description>${esc(SITE_DESCRIPTION)}</description><language>ja</language><atom:link href="${SITE_URL}/feed/" rel="self" type="application/rss+xml"/>${items}</channel></rss>`;
  return new Response(xml, { headers: { "content-type": "application/rss+xml; charset=utf-8" } });
}
