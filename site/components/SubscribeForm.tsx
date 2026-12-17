"use client";

import { useState } from "react";

/**
 * 新着メールの購読欄（旧サイトの .subscribe）。送ると確認メールが届き、リンクを押して登録が終わる（二重の確認）。
 * 配信は毎朝か週1回（月曜の朝）を選べる
 */
export function SubscribeForm({
  title = "メールで受け取る",
  lead = "東南アジア6カ国のビジネスニュースを、毎朝または週1回、日本語でお届けします。",
  cta = false,
}: { title?: string; lead?: string; cta?: boolean }) {
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [message, setMessage] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    setState("sending");
    const res = await fetch("/api/subscribe/", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ email: form.get("email"), plan: form.get("plan"), website: form.get("website") }),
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
    <section className={`subscribe${cta ? " subscribe--cta" : ""}`}>
      <h2>{title}</h2>
      <p className="lead">{lead}</p>
      {state === "sent" ? (
        <p className="ok" role="status">{message}</p>
      ) : (
        <form onSubmit={onSubmit}>
          <label className="sr-only" htmlFor={cta ? "nl-email-cta" : "nl-email"}>メールアドレス</label>
          <input id={cta ? "nl-email-cta" : "nl-email"} type="email" name="email" required autoComplete="email" placeholder="you@example.com" inputMode="email" />
          {/* 迷惑投稿よけ。人には見えない欄に入力があれば受け付けない */}
          <p className="sbd-hp" aria-hidden>
            <label>
              この欄は入力しないでください
              <input type="text" name="website" tabIndex={-1} autoComplete="off" />
            </label>
          </p>
          <button type="submit" disabled={state === "sending"}>
            {state === "sending" ? "送信中…" : "無料で購読する"}
          </button>
          <fieldset className="sbd-nl-opt">
            <legend>配信頻度</legend>
            <label className="sbd-chip">
              <input type="radio" name="plan" value="daily" defaultChecked />
              <span>毎朝</span>
            </label>
            <label className="sbd-chip">
              <input type="radio" name="plan" value="weekly" />
              <span>週1回（月曜の朝）</span>
            </label>
          </fieldset>
        </form>
      )}
      {state === "error" && <p className="ng" role="alert">{message}</p>}
      <p className="note">配信停止はメール内のリンクからいつでもできます。</p>
    </section>
  );
}
