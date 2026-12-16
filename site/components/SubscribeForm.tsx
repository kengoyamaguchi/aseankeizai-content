"use client";

import { useState } from "react";
import styles from "./ui.module.css";

/** 新着メールの購読欄。送ると確認メールが届き、リンクを押して登録が終わる（二重の確認） */
export function SubscribeForm({ compact = false }: { compact?: boolean }) {
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [message, setMessage] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    setState("sending");
    const res = await fetch("/api/subscribe/", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ email: form.get("email"), website: form.get("website") }),
    }).catch(() => null);
    if (res?.ok) {
      setState("sent");
      setMessage("確認メールを送りました。メールのリンクを開くと登録が終わります。");
    } else {
      setState("error");
      setMessage((await res?.json().catch(() => null))?.error ?? "送信できませんでした。時間をおいてお試しください。");
    }
  }

  return (
    <form onSubmit={onSubmit} className={compact ? styles.subscribeCompact : styles.subscribe}>
      {!compact && <p className={styles.subscribeTitle}>新着ニュースをメールで受け取る（無料）</p>}
      <div className={styles.subscribeRow}>
        <input type="email" name="email" required placeholder="メールアドレス" aria-label="メールアドレス" />
        {/* 迷惑投稿よけ。人には見えない欄に入力があれば受け付けない */}
        <input type="text" name="website" tabIndex={-1} autoComplete="off" className={styles.honeypot} aria-hidden />
        <button type="submit" disabled={state === "sending" || state === "sent"}>
          {state === "sending" ? "送信中…" : "登録"}
        </button>
      </div>
      {message && <p role="status">{message}</p>}
      {!compact && (
        <p className={styles.note}>
          毎朝7時に前日の新着をまとめて1通お送りします。配信停止はメール内のリンクからいつでもできます。
        </p>
      )}
    </form>
  );
}
