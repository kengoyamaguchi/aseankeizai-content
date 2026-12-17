"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSyncExternalStore } from "react";

const WEEK = ["日", "月", "火", "水", "木", "金", "土"];
function todayJst() {
  const d = new Date(Date.now() + 9 * 3600_000);
  return `${d.getUTCMonth() + 1}月${d.getUTCDate()}日（${WEEK[d.getUTCDay()]}）`;
}

/** 日付の帯の「12月17日（木）」。ページは作り置きなので、表示する時に JST で出し直す */
const noSubscribe = () => () => {};
export function Today() {
  // サーバーでは空、ブラウザでは今日の日付（作り置きのページでも日付がずれない）
  const text = useSyncExternalStore(noSubscribe, todayJst, () => "");
  return <span className="today">{text}</span>;
}

/** 今いるページのタブに is-current を付ける */
export function NavLink({
  href, exact = false, className = "", children,
}: { href: string; exact?: boolean; className?: string; children: React.ReactNode }) {
  const path = usePathname() ?? "/";
  const current = exact ? path === href || /^\/page\/\d+\/?$/.test(path) : path.startsWith(href);
  return (
    <Link href={href} className={`${className} ${current ? "is-current" : ""}`.trim() || undefined}>
      {children}
    </Link>
  );
}
