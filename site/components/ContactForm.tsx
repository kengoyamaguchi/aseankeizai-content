"use client";

import { useState } from "react";
import { CONTACT_TOPICS } from "@/lib/contact-topics";

const field = { display: "grid", gap: 4 } as const;
const input = { padding: 10, fontSize: 16, border: "1px solid var(--line)", fontFamily: "inherit" } as const;

/** 問い合わせフォーム。送信内容はサイトに保存せず、編集部宛てのメールで届く */
export function ContactForm({ defaultTopic = "general" }: { defaultTopic?: string }) {
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [message, setMessage] = useState("");
  // 開いてすぐの送信はロボットとみなす（サーバー側でも確かめる）
  const [openedAt] = useState(() => Date.now());

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    setState("sending");
    const res = await fetch("/api/contact/", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ ...Object.fromEntries(f.entries()), openedAt }),
    }).catch(() => null);
    if (res?.ok) {
      setState("sent");
      setMessage("送信しました。担当者よりご連絡します。");
      e.currentTarget?.reset();
    } else {
      setState("error");
      setMessage((await res?.json().catch(() => null))?.error ?? "送信できませんでした。時間をおいてお試しください。");
    }
  }

  if (state === "sent") return <p role="status"><strong>{message}</strong></p>;

  return (
    <form onSubmit={onSubmit} style={{ display: "grid", gap: 16, maxWidth: 560, margin: "24px 0" }}>
      <label style={field}>
        お問い合わせの種類
        <select name="topic" defaultValue={defaultTopic} style={input}>
          {Object.entries(CONTACT_TOPICS).map(([value, label]) => (
            <option key={value} value={value}>{label}</option>
          ))}
        </select>
      </label>
      <label style={field}>
        お名前（必須）
        <input name="name" required maxLength={100} autoComplete="name" style={input} />
      </label>
      <label style={field}>
        会社名
        <input name="company" maxLength={200} autoComplete="organization" style={input} />
      </label>
      <label style={field}>
        メールアドレス（必須）
        <input name="email" type="email" required maxLength={254} autoComplete="email" style={input} />
      </label>
      <label style={field}>
        内容（必須）
        <textarea name="message" required minLength={10} maxLength={5000} rows={8} style={input} />
      </label>
      {/* 迷惑投稿よけ。人には見えない欄 */}
      <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden style={{ position: "absolute", left: -9999 }} />
      <button
        type="submit"
        disabled={state === "sending"}
        style={{ padding: 12, background: "var(--navy)", color: "#fff", border: 0, fontWeight: 700, fontSize: 16 }}
      >
        {state === "sending" ? "送信中…" : "送信する"}
      </button>
      {message && <p role="alert">{message}</p>}
    </form>
  );
}
