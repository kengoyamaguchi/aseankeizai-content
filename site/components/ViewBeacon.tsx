"use client";

import { useEffect } from "react";

/** 記事の閲覧を1回数える。同じタブで読み直しても、30分は数え直さない */
export function ViewBeacon({ slug }: { slug: string }) {
  useEffect(() => {
    const key = `pv:${slug}`;
    try {
      const last = Number(sessionStorage.getItem(key) ?? 0);
      if (Date.now() - last < 30 * 60_000) return;
      sessionStorage.setItem(key, String(Date.now()));
    } catch {
      // 保存できないブラウザでも数える
    }
    fetch("/api/view/", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ slug }),
      keepalive: true,
    }).catch(() => {});
  }, [slug]);
  return null;
}
