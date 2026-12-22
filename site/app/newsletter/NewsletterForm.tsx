"use client";

import { useState } from "react";
import { NewsletterOptions, subscribeBody } from "@/components/NewsletterOptions";

export function NewsletterForm() {
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    setBusy(true);
    const res = await fetch("/api/subscribe/", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(subscribeBody(f)),
    }).catch(() => null);
    setBusy(false);
    setMessage(
      res?.ok
        ? "確認メールを送りました。メールのリンクを開くと登録が終わります。"
        : ((await res?.json().catch(() => null))?.error ?? "送信できませんでした。"),
    );
  }
  return (
    <form onSubmit={onSubmit} style={{ display: "grid", gap: 12, maxWidth: 640, margin: "20px 0" }}>
      <div className="subscribe subscribe--page">
        <NewsletterOptions idPrefix="nl-page" />
      </div>
      <input type="email" name="email" required placeholder="メールアドレス" style={{ padding: 10, fontSize: 16 }} />
      <input type="text" name="website" tabIndex={-1} autoComplete="off" style={{ position: "absolute", left: -9999 }} aria-hidden />
      <button type="submit" disabled={busy} style={{ padding: 10, background: "var(--red)", color: "#fff", border: 0, fontWeight: 700 }}>
        {busy ? "送信中…" : "登録する"}
      </button>
      {message && <p role="status">{message}</p>}
    </form>
  );
}
