"use client";

import { useEffect } from "react";

/** 記事の閲覧を1回数える。同じタブで読み直しても、30分は数え直さない */
export function ViewBeacon({ slug, kind = "article" }: { slug: string; kind?: "article" | "japan" }) {
  useEffect(() => {
    // X の投稿からの着地を数える（記事リンクに utm_source=x が付いている）
    let src: string | null = null;
    try {
      src = new URLSearchParams(location.search).get("utm_source");
    } catch {
      // 読めなくても閲覧は数える
    }
    const key = kind === "japan" ? `pv:japan:${slug}` : `pv:${slug}`;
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
      body: JSON.stringify({ slug, ...(kind === "japan" ? { kind } : {}), ...(src === "x" ? { src } : {}) }),
      keepalive: true,
    }).catch(() => {});
  }, [slug, kind]);
  return null;
}
