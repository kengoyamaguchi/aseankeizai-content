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

// 旧サイト（WordPress）から移した本文・固定ページ用。見出し・表・定義リストと class を許す。
// スクリプトやイベント属性、style、フォームは消す
export function cleanLegacyHtml(html: string): string {
  return sanitizeHtml(html, {
    allowedTags: [
      "p", "ul", "ol", "li", "h2", "h3", "h4", "strong", "em", "b", "i", "a", "br", "hr", "span", "div",
      "dl", "dt", "dd", "time", "blockquote", "figure", "figcaption", "img", "small", "sup", "sub",
      "table", "thead", "tbody", "tr", "th", "td", "caption",
    ],
    allowedAttributes: {
      "*": ["class", "id"],
      a: ["href", "rel", "target"],
      img: ["src", "alt", "width", "height", "loading"],
      time: ["datetime"],
      th: ["colspan", "rowspan", "scope"],
      td: ["colspan", "rowspan"],
    },
    allowedSchemes: ["https", "http", "mailto"],
    transformTags: {
      a: (tagName, attribs) => {
        const href = (attribs.href ?? "").replace(/^https:\/\/aseankeizai\.jp(?=\/)/, "");
        const external = /^https?:\/\//.test(href);
        const out: Record<string, string> = external
          ? { href, rel: "nofollow noopener", target: "_blank" }
          : { href };
        if (attribs.class) out.class = attribs.class;
        return { tagName, attribs: out };
      },
    },
  });
}

// 特集（/features/）の本文用。原稿はリポジトリの features/ にあり、段組み・表・目次などの class を使う。
// class・id・読み上げ用の属性は通し、style は棒グラフと表の列に要る幅と高さだけを通す。スクリプトやイベント属性は消す
export function cleanFeatureHtml(html: string): string {
  return sanitizeHtml(html, {
    allowedTags: [
      "p", "ul", "ol", "li", "h1", "h2", "h3", "h4", "strong", "em", "b", "i", "a", "br", "span", "div", "small",
      "section", "article", "nav", "figure", "figcaption", "img", "dl", "dt", "dd", "time",
      "table", "thead", "tbody", "tr", "th", "td", "caption",
    ],
    allowedAttributes: {
      "*": ["class", "id", "aria-label", "aria-hidden", "aria-current"],
      a: ["href", "rel", "target", "tabindex"],
      img: ["src", "alt", "width", "height", "loading"],
      time: ["datetime"],
      th: ["colspan", "rowspan", "scope", "style"],
      td: ["colspan", "rowspan", "style"],
      i: ["style"],
    },
    allowedStyles: { "*": { width: [/^\d+(\.\d+)?%$/], height: [/^\d+px$/] } },
    allowedSchemes: ["https", "http"],
    allowedSchemesAppliedToAttributes: ["href", "src"],
    transformTags: {
      a: (tagName, attribs) => {
        const href = (attribs.href ?? "").replace(/^https:\/\/aseankeizai\.jp(?=\/)/, "");
        const external = /^https?:\/\//.test(href);
        const out: Record<string, string> = external ? { href, rel: "nofollow noopener", target: "_blank" } : { href };
        for (const k of ["class", "id", "tabindex", "aria-label", "aria-hidden", "aria-current"]) if (attribs[k]) out[k] = attribs[k];
        return { tagName, attribs: out };
      },
    },
  });
}
