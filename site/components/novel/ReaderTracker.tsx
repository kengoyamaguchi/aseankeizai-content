"use client";

import { useEffect } from "react";
import { markRead, setBookmark, track } from "./track";

/**
 * 各ページで動く。しおりを残し、GA4 にページの表示・読み終わり（最後までスクロール）・「次へ」の押下を送る。
 * 読み終わりは本文の終わりの印（#novel-end）が画面に入ったとき。話の最後のページなら、その話を「読んだ」にする
 */
export function ReaderTracker({ work, ep, page, pages, gated }: { work: string; ep: string; page: number; pages: number; gated: boolean }) {
  useEffect(() => {
    const base = { novel: work, episode: ep, page };
    track("novel_page_view", base);

    const end = document.getElementById("novel-end");
    let done = false;
    const io =
      end &&
      new IntersectionObserver((entries) => {
        if (done || !entries.some((x) => x.isIntersecting)) return;
        done = true;
        track("novel_page_complete", base);
        if (page === pages) markRead(work, ep);
      });
    // 本文が見えてから、しおりを残し、読み終わりを見始める（登録が要るページは本文が届いてから）
    const start = () => {
      setBookmark(work, ep, page);
      if (io && end) io.observe(end);
    };
    if (gated) window.addEventListener("novel:unlocked", start, { once: true });
    else start();

    const onClick = (ev: MouseEvent) => {
      const a = (ev.target as HTMLElement).closest?.("a");
      if (!a) return;
      if (a.dataset.novelNext) track("novel_next_click", { ...base, to: a.dataset.novelNext });
      if (a.dataset.novelNews) track("related_news_click", { ...base, url: a.getAttribute("href") });
      if (a.dataset.novelShare) track("share", { method: a.dataset.novelShare, content_type: "novel", item_id: `${work}/${ep}` });
    };
    document.addEventListener("click", onClick);

    // ログイン用リンクから戻ってきたとき（?login=1）。計測してから URL を元に戻す
    const url = new URL(location.href);
    if (url.searchParams.get("login") === "1") {
      track("login_link_open", base);
      url.searchParams.delete("login");
      history.replaceState(null, "", url.pathname + url.search + url.hash);
    }
    return () => {
      window.removeEventListener("novel:unlocked", start);
      io?.disconnect();
      document.removeEventListener("click", onClick);
    };
  }, [work, ep, page, pages, gated]);
  return null;
}
