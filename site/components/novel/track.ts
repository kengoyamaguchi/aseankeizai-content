// GA4 のイベント。本番だけで gtag がある（app/layout.tsx）。無ければ何もしない
type Gtag = (cmd: "event", name: string, params?: Record<string, unknown>) => void;
export function track(name: string, params: Record<string, unknown> = {}) {
  const g = (globalThis as unknown as { gtag?: Gtag }).gtag;
  if (typeof g === "function") g("event", name, params);
  // 手元の確認用（本番では gtag があるので出ない）
  else if (process.env.NODE_ENV !== "production") console.debug("[ga]", name, params);
}

// しおり（読んだ位置）はこの端末のブラウザに残す。登録の有無に関わらず同じ
export type Bookmark = { e: string; p: number; at: number };
const key = (work: string) => `novel-bookmark:${work}`;
const readKey = (work: string) => `novel-read:${work}`;

export function getBookmark(work: string): Bookmark | null {
  try {
    const b = JSON.parse(localStorage.getItem(key(work)) ?? "null");
    return b && typeof b.e === "string" && typeof b.p === "number" ? b : null;
  } catch {
    return null;
  }
}
export function setBookmark(work: string, e: string, p: number) {
  try {
    localStorage.setItem(key(work), JSON.stringify({ e, p, at: Date.now() }));
  } catch {}
}
export function getRead(work: string): string[] {
  try {
    const r = JSON.parse(localStorage.getItem(readKey(work)) ?? "[]");
    return Array.isArray(r) ? r.filter((x) => typeof x === "string") : [];
  } catch {
    return [];
  }
}
export function markRead(work: string, e: string) {
  try {
    const r = getRead(work);
    if (!r.includes(e)) localStorage.setItem(readKey(work), JSON.stringify([...r, e]));
  } catch {}
}
