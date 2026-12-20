import Link from "next/link";
import { formatMdHm } from "@/lib/site";
import { type JapanNews, japanNewsPath, placeLabel, SOURCE_KIND_LABEL } from "@/lib/japan-news";

/** 日本企業ニュースの一覧。短信なので、本文（3〜5文）と出典まで一覧で読めるようにする */
export function JapanNewsList({ items }: { items: JapanNews[] }) {
  return (
    <ul className="jn-list">
      {items.map((n) => (
        <li key={n.slug}>
          <JapanNewsMeta n={n} />
          <h3>
            <Link href={japanNewsPath(n.slug)}>{n.title}</Link>
          </h3>
          <p className="jn-body">{n.body}</p>
          <p className="jn-src">
            出典：
            {n.sources.map((s, i) => (
              <span key={s.url}>
                {i > 0 && "、"}
                <a href={s.url} rel="nofollow noopener" target="_blank">
                  {s.name}
                </a>
                （{SOURCE_KIND_LABEL[s.kind]}）
              </span>
            ))}
          </p>
        </li>
      ))}
    </ul>
  );
}

export function JapanNewsMeta({ n }: { n: JapanNews }) {
  return (
    <div className="jn-meta">
      <span className="time">{formatMdHm(n.publishAt)}</span>
      <span className="country">{placeLabel(n)}</span>
      <span className="corner">{n.corner}</span>
      <span>{n.kind}</span>
      <span>{n.industry}</span>
    </div>
  );
}
