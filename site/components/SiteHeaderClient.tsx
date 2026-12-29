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

/**
 * 決まった時刻（from、ミリ秒）から出すタブ。「特集」の公開に使う。
 * ページは作り置きなので、作った時点で公開前だったページでも、読者のブラウザーの時計で時刻を過ぎていれば出す。
 * live はページを作った時点の判定。from が null なら時計では出さない（公開を止めているとき）
 */
export function TimedNavLink({
  from, live, ...props
}: { from: number | null; live: boolean; href: string; className?: string; children: React.ReactNode }) {
  const show = useSyncExternalStore(noSubscribe, () => live || (from !== null && Date.now() >= from), () => live);
  return show ? <NavLink {...props} /> : null;
}
