import type { Metadata } from "next";

export const metadata: Metadata = { title: "運営者情報・編集方針", alternates: { canonical: "/about/" } };

// 文面は WordPress の固定ページから移す（書き出し後に差し替える）
export default function Page() {
  return (
    <div className="container" style={{ padding: "24px 16px 64px" }}>
      <main className="prose">
        <h1 className="page-title">運営者情報・編集方針</h1>
        <p>（WordPress の固定ページの文面を移して差し替えます）</p>
      </main>
    </div>
  );
}
