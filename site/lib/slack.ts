import { after } from "next/server";

// メールの登録があったことを、社内の Slack（#aseankeizai-subscribers）に知らせる。
// 送り先は環境変数 SLACK_SUBSCRIBERS_WEBHOOK_URL（Slack の Incoming Webhook の URL。URL 自体が鍵なので、コードや記録に書かない）。
// Vercel では aseankeizaimailslack という名前で登録してある（保存した鍵の名前は変えられないため、両方の名前を読む）。
// 未設定なら何もしない。通知に失敗しても、登録は止めない。

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/** 応答を返したあとに送る（登録した人を待たせない） */
export function notifySignup(input: { kind: string; email: string; detail?: string; total?: () => Promise<number> }) {
  const url = (process.env.SLACK_SUBSCRIBERS_WEBHOOK_URL ?? process.env.aseankeizaimailslack)?.trim();
  if (!url) return;
  if (process.env.VERCEL && !url.startsWith("https://hooks.slack.com/services/")) {
    // 値そのものは記録に書かない
    console.error("slack: webhook url is not a Slack webhook");
    return;
  }
  const at = new Date().toLocaleString("ja-JP", { timeZone: "Asia/Tokyo", dateStyle: "medium", timeStyle: "short" });
  after(async () => {
    try {
      const total = input.total ? await input.total().catch(() => undefined) : undefined;
      const text = [
        `${input.kind}がありました`,
        `メールアドレス: ${esc(input.email)}`,
        input.detail && `内容: ${esc(input.detail)}`,
        `登録日時: ${at}`,
        total !== undefined && `ニュースレターの登録者: ${total}人`,
      ]
        .filter(Boolean)
        .join("\n");
      const res = await fetch(url, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ text, unfurl_links: false }),
        signal: AbortSignal.timeout(8000),
      });
      if (!res.ok) console.error("slack: notify failed", res.status);
    } catch (e) {
      // 送り先の URL が記録に残らないよう、種類だけを書く
      console.error("slack: notify failed", (e as Error).name);
    }
  });
}
