"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";
import { getBookmark, getRead } from "./track";

const noSubscribe = () => () => {};

/**
 * 「続きから読む」。この端末のしおりがあればその位置へ、無ければ第1話へ。
 * labels は話のファイル名（1-03）から「第1巻 第3話」への対応
 */
export function ContinueLink({
  work, labels, firstHref, className, showProgress = false, total = 0,
}: { work: string; labels: Record<string, string>; firstHref: string; className?: string; showProgress?: boolean; total?: number }) {
  const snap = useSyncExternalStore(
    noSubscribe,
    () => {
      const b = getBookmark(work);
      return JSON.stringify({ b, read: getRead(work).length });
    },
    () => "null",
  );
  const data = JSON.parse(snap) as { b: { e: string; p: number } | null; read: number } | null;
  const b = data?.b && labels[data.b.e] ? data.b : null;
  const href = b ? `/novel/${work}/${b.e}/${b.p > 1 ? `${b.p}/` : ""}` : firstHref;
  return (
    <>
      <Link href={href} className={className} data-novel-next={b ? "continue" : "first"}>
        {b ? `続きから読む（${labels[b.e]}・${b.p}ページ目）` : "第1話から読む"}
      </Link>
      {showProgress && b && total > 0 && (
        <span className="novel-progress" aria-label={`${total}話中${data?.read ?? 0}話を読了`}>
          <span className="novel-progress-bar"><span style={{ width: `${Math.round(((data?.read ?? 0) / total) * 100)}%` }} /></span>
          <span className="novel-progress-text">{total}話中{data?.read ?? 0}話を読了</span>
        </span>
      )}
    </>
  );
}
