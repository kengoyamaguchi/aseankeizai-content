import sanitizeHtml from "sanitize-html";

// 記事本文で許す HTML は CLAUDE.md の規則と同じ（p ul ol li h3 strong em a）。
// 記事 JSON にスクリプトなどが紛れ込んでも、表示の前にここで消す。
export function cleanArticleHtml(html: string): string {
  return sanitizeHtml(html, {
    allowedTags: ["p", "ul", "ol", "li", "h3", "strong", "em", "a"],
    allowedAttributes: { a: ["href", "rel", "target"] },
    allowedSchemes: ["https", "http"],
    transformTags: {
      a: (tagName, attribs) => {
        const href = attribs.href ?? "";
        const external = /^https?:\/\//.test(href) && !href.startsWith("https://aseankeizai.jp");
        const out: Record<string, string> = external
          ? { href, rel: "nofollow noopener", target: "_blank" }
          : { href };
        return { tagName, attribs: out };
      },
    },
    allowedSchemesAppliedToAttributes: ["href"],
  });
}
