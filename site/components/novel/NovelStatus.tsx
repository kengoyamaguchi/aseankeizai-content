"use client";

import { useSyncExternalStore } from "react";

const noSubscribe = () => () => {};

/** ログイン用リンクが期限切れ・失敗だったときの知らせ（/novel/?status=…） */
export function NovelStatus() {
  const status = useSyncExternalStore(noSubscribe, () => new URLSearchParams(location.search).get("status") ?? "", () => "");
  if (status === "expired")
    return <p className="novel-status" role="status">ログイン用のリンクの期限が切れているか、正しくありません。読んでいたページから、もう一度メールアドレスを入れてください。</p>;
  if (status === "error")
    return <p className="novel-status" role="alert">登録できませんでした。時間をおいて、もう一度お試しください。</p>;
  return null;
}
