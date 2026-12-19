"use client";

import { useState } from "react";

/** 共有ボタン（話の最後のページ）。共有される URL はその話の1ページ目 */
export function ShareButtons({ url, text }: { url: string; text: string }) {
  const [copied, setCopied] = useState(false);
  const u = encodeURIComponent(url);
  const t = encodeURIComponent(text);
  const links = [
    { id: "x", label: "X", href: `https://twitter.com/intent/tweet?url=${u}&text=${t}` },
    { id: "linkedin", label: "LinkedIn", href: `https://www.linkedin.com/sharing/share-offsite/?url=${u}` },
    { id: "facebook", label: "Facebook", href: `https://www.facebook.com/sharer/sharer.php?u=${u}` },
    { id: "line", label: "LINE", href: `https://social-plugins.line.me/lineit/share?url=${u}` },
  ];
  return (
    <div className="novel-share">
      <span className="novel-share-label">この話を共有する</span>
      {links.map((l) => (
        <a key={l.id} href={l.href} target="_blank" rel="noopener" data-novel-share={l.id}>{l.label}</a>
      ))}
      <button
        type="button"
        onClick={() => navigator.clipboard?.writeText(url).then(() => setCopied(true)).catch(() => {})}
      >
        {copied ? "コピーしました" : "URLをコピー"}
      </button>
    </div>
  );
}
