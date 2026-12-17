import { createSign } from "node:crypto";

// Google の API を「サービス アカウント」で呼ぶ（外部のライブラリを使わず、署名だけ自前で作る）。
// 環境変数 GOOGLE_SERVICE_ACCOUNT_JSON に、Google Cloud で作ったサービス アカウントの鍵（JSON）を丸ごと入れる。
// そのアカウントのメールアドレスを、Search Console のプロパティにユーザー（オーナー）として足しておく。

type Key = { client_email: string; private_key: string };

function serviceAccount(): Key | null {
  const raw = process.env.GOOGLE_SERVICE_ACCOUNT_JSON;
  if (!raw) return null;
  try {
    const k = JSON.parse(raw) as Key;
    return k.client_email && k.private_key ? k : null;
  } catch {
    return null;
  }
}
export const googleEnabled = () => serviceAccount() !== null;

const b64 = (v: string | Buffer) => Buffer.from(v).toString("base64url");

/** サービス アカウントの鍵で、1時間有効のアクセストークンをもらう */
export async function googleAccessToken(scope: string): Promise<string> {
  const key = serviceAccount();
  if (!key) throw new Error("GOOGLE_SERVICE_ACCOUNT_JSON が設定されていません");
  const now = Math.floor(Date.now() / 1000);
  const head = b64(JSON.stringify({ alg: "RS256", typ: "JWT" }));
  const claim = b64(
    JSON.stringify({ iss: key.client_email, scope, aud: "https://oauth2.googleapis.com/token", iat: now, exp: now + 3600 }),
  );
  const signature = createSign("RSA-SHA256").update(`${head}.${claim}`).sign(key.private_key);
  const res = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "content-type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer",
      assertion: `${head}.${claim}.${b64(signature)}`,
    }),
    cache: "no-store",
  });
  const json = (await res.json().catch(() => ({}))) as { access_token?: string; error?: string; error_description?: string };
  if (!res.ok || !json.access_token) throw new Error(`token: ${json.error ?? res.status} ${json.error_description ?? ""}`);
  return json.access_token;
}

/**
 * Search Console にサイトマップを送る（sitemaps.submit）。
 * property は Search Console のプロパティ名：ドメイン プロパティなら「sc-domain:aseankeizai.jp」、URL プロパティなら「https://aseankeizai.jp/」
 */
export async function submitSitemap(property: string, sitemapUrl: string) {
  const token = await googleAccessToken("https://www.googleapis.com/auth/webmasters");
  const url = `https://www.googleapis.com/webmasters/v3/sites/${encodeURIComponent(property)}/sitemaps/${encodeURIComponent(sitemapUrl)}`;
  const res = await fetch(url, { method: "PUT", headers: { authorization: `Bearer ${token}` }, cache: "no-store" });
  if (!res.ok) throw new Error(`submit ${sitemapUrl}: ${res.status} ${(await res.text()).slice(0, 200)}`);
}
