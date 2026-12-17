"use client";

import { useRef, useState } from "react";

/** ランキングの「24時間・週間・月間」の切り替え。一覧はサーバーで3つとも作り、表示だけを切り替える */
export function RankingTabs({ windows, children }: { windows: { key: string; label: string }[]; children: React.ReactNode }) {
  const [current, setCurrent] = useState(windows[0].key);
  const box = useRef<HTMLDivElement>(null);
  function pick(key: string) {
    setCurrent(key);
    box.current?.querySelectorAll<HTMLElement>(".ranking-list").forEach((el) => {
      el.classList.toggle("is-hidden", el.dataset.win !== key);
    });
  }
  return (
    <>
      <div className="ranking-tabs">
        {windows.map((w) => (
          <button key={w.key} type="button" className={w.key === current ? "is-current" : undefined} onClick={() => pick(w.key)}>
            {w.label}
          </button>
        ))}
      </div>
      <div ref={box}>{children}</div>
    </>
  );
}
