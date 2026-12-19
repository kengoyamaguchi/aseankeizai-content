"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { INDUSTRIES, NO_PROBLEM, PROBLEMS, ROLES } from "@/lib/novel-profile";
import { track } from "./track";

type Props = {
  work: string;
  ep: string;
  page: number;
  /** このページに要る登録（1 か 2） */
  need: 1 | 2;
  /** 登録画面の上に出す一文と、ボタンの文字（work.json の gates） */
  hook: string;
  button: string;
  hook2: string;
  button2: string;
  returnTo: string;
};

type State =
  | { kind: "loading" }
  | { kind: "body"; html: string }
  | { kind: "step1" }
  | { kind: "sent"; devLink?: string }
  | { kind: "step2" }
  | { kind: "error" };

/**
 * 登録が要るページの本文。ページの HTML には本文を入れず、ここで /api/novel/page/ から受け取る。
 * 足りなければ、ステップ1（メール登録）かステップ2（3つの質問）の画面を出す
 */
export function NovelGate(p: Props) {
  const [state, setState] = useState<State>({ kind: "loading" });

  async function load() {
    const res = await fetch(`/api/novel/page/?w=${p.work}&e=${p.ep}&p=${p.page}`, { cache: "no-store" }).catch(() => null);
    if (!res) return setState({ kind: "error" });
    const data = res.ok ? ((await res.json().catch(() => null)) as { html?: string; locked?: boolean; step?: number } | null) : null;
    if (data?.html) {
      setState({ kind: "body", html: data.html });
      window.dispatchEvent(new CustomEvent("novel:unlocked"));
      return;
    }
    if (data?.locked) {
      const show = (data.step ?? 0) >= 1 ? "step2" : "step1";
      track("gate_view", { novel: p.work, episode: p.ep, page: p.page, step: show === "step1" ? 1 : 2 });
      return setState({ kind: show });
    }
    setState({ kind: "error" });
  }

  useEffect(() => {
    // 本文の取得は画面を出したあと。表示の状態はこの1か所でだけ変える
    // eslint-disable-next-line react-hooks/set-state-in-effect
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [p.work, p.ep, p.page]);

  if (state.kind === "loading") return <div className="novel-loading" aria-busy="true">読み込み中…</div>;
  if (state.kind === "body") return <div className="novel-text" dangerouslySetInnerHTML={{ __html: state.html }} />;
  if (state.kind === "error")
    return (
      <div className="novel-gate">
        <p>本文を読み込めませんでした。</p>
        <button type="button" className="novel-btn" onClick={() => { setState({ kind: "loading" }); load(); }}>もう一度読み込む</button>
      </div>
    );
  if (state.kind === "step1" || state.kind === "sent") return <Step1 {...p} sent={state.kind === "sent" ? state : null} onSent={(devLink) => setState({ kind: "sent", devLink })} />;
  return <Step2 {...p} onDone={() => { setState({ kind: "loading" }); load(); }} />;
}

function Step1({ work, ep, page, hook, button, returnTo, sent, onSent }: Props & { sent: { devLink?: string } | null; onSent: (devLink?: string) => void }) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    setBusy(true);
    setError("");
    const res = await fetch("/api/novel/register/", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        email: form.get("email"),
        newsletter: form.get("newsletter") ? form.get("plan") : "none",
        returnTo,
        website: form.get("website"),
      }),
    }).catch(() => null);
    setBusy(false);
    const data = await res?.json().catch(() => null);
    if (res?.ok) {
      track("sign_up", { method: "email", novel: work, episode: ep, page, newsletter: form.get("newsletter") ? form.get("plan") : "none" });
      onSent(data?.devLink);
    } else {
      setError(data?.error ?? "送信できませんでした。時間をおいてお試しください。");
    }
  }

  if (sent)
    return (
      <section className="novel-gate" aria-live="polite">
        <h2>メールを送りました</h2>
        <p>届いたメールのリンクを開くと、このページの続きから読めます。リンクは24時間有効です。</p>
        <p className="novel-gate-note">メールが見当たらないときは、迷惑メールのフォルダもご確認ください。</p>
        {sent.devLink && (
          <p className="novel-gate-note">
            （手元の試験用）<a href={sent.devLink}>ログイン用リンクを開く</a>
          </p>
        )}
      </section>
    );

  return (
    <section className="novel-gate">
      <p className="novel-gate-hook">{hook}</p>
      <h2>ここから先は、無料のメール登録で最後まで読めます</h2>
      <p>メールアドレスを入れると、ログイン用のリンクが届きます。全5巻・65話を、続きから最後まで読めます。</p>
      <form onSubmit={onSubmit}>
        <label className="novel-label" htmlFor="novel-email">メールアドレス</label>
        <input id="novel-email" className="novel-input" type="email" name="email" required autoComplete="email" inputMode="email" placeholder="you@example.co.jp" />
        <p className="sbd-hp" aria-hidden>
          <label>
            この欄は入力しないでください
            <input type="text" name="website" tabIndex={-1} autoComplete="off" />
          </label>
        </p>
        <fieldset className="novel-nl">
          <legend className="sr-only">ニュースレター</legend>
          <label className="novel-check">
            <input type="checkbox" name="newsletter" value="1" />
            <span>ニュースレターも受け取る（任意）</span>
          </label>
          <span className="novel-nl-plan">
            <label><input type="radio" name="plan" value="daily" defaultChecked /> 毎朝</label>
            <label><input type="radio" name="plan" value="weekly" /> 週1回（月曜の朝）</label>
          </span>
        </fieldset>
        <button type="submit" className="novel-btn novel-btn-main" disabled={busy}>{busy ? "送信中…" : button}</button>
      </form>
      {error && <p className="novel-gate-error" role="alert">{error}</p>}
      <ul className="novel-gate-terms">
        <li>登録すると、小説の新しい作品や話の公開のお知らせが届きます。お知らせにはスポンサーの広告が入ることがあります。</li>
        <li>配信はメール内のリンクからいつでも停止できます。</li>
        <li>メールアドレスを広告主に渡すことはありません。<Link href="/privacy/">プライバシーポリシー</Link></li>
        <li>別の端末で登録済みの方も、同じアドレスを入れるとリンクが届きます。</li>
      </ul>
    </section>
  );
}

function Step2({ work, ep, page, hook2, button2, onDone }: Props & { onDone: () => void }) {
  const [problems, setProblems] = useState<string[]>([]);
  const [industry, setIndustry] = useState("");
  const [role, setRole] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  function toggle(v: string) {
    setProblems((cur) => {
      if (v === NO_PROBLEM) return cur.includes(v) ? [] : [v];
      const rest = cur.filter((x) => x !== NO_PROBLEM);
      return rest.includes(v) ? rest.filter((x) => x !== v) : [...rest, v];
    });
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (problems.length === 0 || !industry || !role) return setError("3つの質問すべてに答えてください。");
    setBusy(true);
    setError("");
    const res = await fetch("/api/novel/profile/", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ problems, industry, role }),
    }).catch(() => null);
    setBusy(false);
    if (res?.ok) {
      track("profile_complete", { novel: work, episode: ep, page });
      onDone();
    } else {
      setError((await res?.json().catch(() => null))?.error ?? "送信できませんでした。時間をおいてお試しください。");
    }
  }

  return (
    <section className="novel-gate">
      <p className="novel-gate-hook">{hook2}</p>
      <h2>続きの前に、3つだけ教えてください</h2>
      <p>タップだけで10秒です。回答は、お届けするニュースを選ぶのに使います。</p>
      <form onSubmit={onSubmit}>
        <fieldset className="novel-q">
          <legend>1. 東南アジアの事業で困っていること（いくつでも）</legend>
          <div className="novel-chips">
            {PROBLEMS.map((v) => (
              <button key={v} type="button" className="novel-chip" aria-pressed={problems.includes(v)} onClick={() => toggle(v)}>{v}</button>
            ))}
          </div>
        </fieldset>
        <div className="novel-q">
          <label className="novel-qlabel" htmlFor="novel-industry">2. 業種</label>
          <select id="novel-industry" className="novel-input" value={industry} onChange={(e) => setIndustry(e.target.value)}>
            <option value="" disabled>選んでください</option>
            {INDUSTRIES.map((v) => <option key={v} value={v}>{v}</option>)}
          </select>
        </div>
        <fieldset className="novel-q">
          <legend>3. 役職</legend>
          <div className="novel-chips">
            {ROLES.map((v) => (
              <button key={v} type="button" className="novel-chip" aria-pressed={role === v} onClick={() => setRole(v)}>{v}</button>
            ))}
          </div>
        </fieldset>
        <button type="submit" className="novel-btn novel-btn-main" disabled={busy}>{busy ? "送信中…" : button2}</button>
      </form>
      {error && <p className="novel-gate-error" role="alert">{error}</p>}
      <p className="novel-gate-note">回答はニュース選びと広告の出し分けに使います。メールアドレスや回答を広告主に渡すことはありません。</p>
    </section>
  );
}
