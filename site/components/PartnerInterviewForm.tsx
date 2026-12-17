"use client";

import { useState } from "react";
import {
  CONSENTS, PHOTO_MAX_BYTES, PHOTO_MAX_COUNT, PHOTO_MAX_EDGE, PHOTO_SOURCE_MAX_BYTES, SECTIONS, type Field,
} from "@/lib/partner-interview";
import styles from "./PartnerInterviewForm.module.css";

/** 写真をブラウザで長辺1600px の JPEG に縮小する（送信の上限 4.5MB に収めるため） */
async function shrink(file: File): Promise<Blob> {
  const bitmap = await createImageBitmap(file);
  const scale = Math.min(1, PHOTO_MAX_EDGE / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(bitmap.height * scale);
  canvas.getContext("2d")!.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  for (const quality of [0.82, 0.7, 0.55]) {
    const blob = await new Promise<Blob | null>((r) => canvas.toBlob(r, "image/jpeg", quality));
    if (blob && blob.size <= PHOTO_MAX_BYTES) return blob;
  }
  throw new Error(`"${file.name}" is too large. Please use a smaller photo.`);
}

function Input({ f }: { f: Field }) {
  const id = `iv-${f.name}`;
  const help = f.help ? `${id}-help` : undefined;
  const common = { id, name: f.name, required: f.required, "aria-describedby": help };
  if (f.type === "radio" || f.type === "checkbox") {
    return (
      <fieldset className={styles.group}>
        <legend className={styles.label}>
          {f.label}
          {f.required && <span className={styles.req}>Required</span>}
        </legend>
        {f.options!.map((o) => (
          <label key={o.value} className={styles.opt}>
            <input type={f.type} name={f.name} value={o.value} required={f.type === "radio" && f.required} />
            <span>{o.label}</span>
          </label>
        ))}
      </fieldset>
    );
  }
  return (
    <>
      <label className={styles.label} htmlFor={id}>
        {f.label}
        {f.required && <span className={styles.req}>Required</span>}
      </label>
      {f.help && <span className={styles.help} id={help}>{f.help}</span>}
      {f.type === "textarea" ? (
        <textarea {...common} maxLength={f.max} />
      ) : f.type === "select" ? (
        <select {...common} defaultValue="">
          <option value="">Select…</option>
          {f.options!.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
        </select>
      ) : f.type === "number" ? (
        <input {...common} type="number" min={1900} max={2030} />
      ) : (
        <input {...common} type={f.type} maxLength={f.max} placeholder={f.placeholder} />
      )}
    </>
  );
}

/** インタビュー応募フォーム。回答はサイトに保存せず、編集部宛てのメールで届く */
export function PartnerInterviewForm() {
  const [state, setState] = useState<"idle" | "sending" | "sent">("idle");
  const [error, setError] = useState("");
  const [openedAt] = useState(() => Date.now());

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    setError("");

    // 必須の複数選択（ブラウザは checkbox の「どれか1つ」を確かめられない）
    for (const f of SECTIONS.flatMap((s) => s.fields)) {
      if (f.type === "checkbox" && f.required && data.getAll(f.name).length === 0) {
        setError(`Please answer: ${f.label}`);
        return;
      }
    }
    const photos = (data.getAll("photos") as File[]).filter((p) => p.size > 0);
    data.delete("photos");
    if (photos.length > PHOTO_MAX_COUNT) return setError(`Please choose up to ${PHOTO_MAX_COUNT} photos.`);
    if (photos.some((p) => p.size > PHOTO_SOURCE_MAX_BYTES)) return setError("Each photo must be 5 MB or smaller.");
    if ((photos.length > 0 || data.get("video_url")) && !data.get("consent_media")) {
      return setError("Please allow us to use your photos and video (section 7), or remove them.");
    }

    setState("sending");
    try {
      for (const [i, p] of photos.entries()) data.append("photos", await shrink(p), `photo-${i + 1}.jpg`);
    } catch (err) {
      setState("idle");
      return setError((err as Error).message);
    }
    data.set("openedAt", String(openedAt));
    const res = await fetch("/api/partner-interview/", { method: "POST", body: data }).catch(() => null);
    if (res?.ok) {
      setState("sent");
      window.scrollTo({ top: 0 });
    } else {
      setState("idle");
      setError((await res?.json().catch(() => null))?.error ?? "We could not send your answers. Please try again later.");
    }
  }

  if (state === "sent") {
    return (
      <div className={styles.done} role="status">
        <h2>Thank you. We have received your answers.</h2>
        <p>Our editors will contact you by email. We will send you the article to check before it is published.</p>
      </div>
    );
  }

  return (
    <form className={styles.form} onSubmit={onSubmit}>
      {/* 迷惑投稿よけ。人には見えない欄 */}
      <div className={styles.hp} aria-hidden>
        <label>
          Leave this empty <input type="text" name="company_url2" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      {SECTIONS.map((s) => (
        <fieldset key={s.title} className={styles.section}>
          <legend>{s.title}</legend>
          {s.note && <p className={styles.note}>{s.note}</p>}
          {s.title.startsWith("5.") && (
            <div className={styles.f}>
              <label className={styles.label} htmlFor="iv-photos">
                Photos (up to {PHOTO_MAX_COUNT}, JPG / PNG / WebP, 5 MB each)
              </label>
              <span className={styles.help}>
                Your office, team, product or customers in use. Please send only photos you own the rights to.
              </span>
              <input id="iv-photos" type="file" name="photos" accept="image/jpeg,image/png,image/webp" multiple />
            </div>
          )}
          {s.fields.map((f) => (
            <div key={f.name} className={styles.f}>
              <Input f={f} />
            </div>
          ))}
        </fieldset>
      ))}
      <fieldset className={styles.section}>
        <legend>7. Confirmation</legend>
        {CONSENTS.map((c) => (
          <div key={c.name} className={styles.f}>
            <label className={styles.opt}>
              <input type="checkbox" name={c.name} value="1" required={c.required} />
              <span>
                {c.label}
                {c.required && <span className={styles.req}>Required</span>}
              </span>
            </label>
          </div>
        ))}
      </fieldset>
      {error && <p className={styles.error} role="alert">{error}</p>}
      <button type="submit" disabled={state === "sending"}>
        {state === "sending" ? "Sending…" : "Send answers"}
      </button>
    </form>
  );
}
