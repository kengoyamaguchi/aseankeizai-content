// 閲覧数の記録と「よく読まれている記事」の集計。保存先は Upstash Redis（Vercel の Marketplace から追加し、プロジェクトにつなぐ）。
// 環境変数が無いあいだは何もしない（ランキングは旧サイトの最後の集計を出す）。
//
// 記録：記事が開かれるたびに、JST の「時」と「日」の箱で記事ごとの回数を1足す
//   pv:h:YYYYMMDDHH（26時間で消える） … 24時間のランキング用
//   pv:d:YYYYMMDD  （32日で消える）   … 週間・月間のランキング用
// 集計：5分に1回だけ、24時間＝直近24の「時」、週間＝直近7日、月間＝直近30日を足し合わせ、上位を取る

const URL_ = process.env.KV_REST_API_URL ?? process.env.UPSTASH_REDIS_REST_URL;
const TOKEN = process.env.KV_REST_API_TOKEN ?? process.env.UPSTASH_REDIS_REST_TOKEN;
export const viewsEnabled = Boolean(URL_ && TOKEN);

export type Cmd = (string | number)[];

function jst(d: Date) {
  const t = new Date(d.getTime() + 9 * 3600_000);
  const p = (n: number) => String(n).padStart(2, "0");
  const day = `${t.getUTCFullYear()}${p(t.getUTCMonth() + 1)}${p(t.getUTCDate())}`;
  return { day, hour: `${day}${p(t.getUTCHours())}` };
}

export async function pipeline(cmds: Cmd[], cache?: { revalidate: number }) {
  const res = await fetch(`${URL_}/pipeline`, {
    method: "POST",
    headers: { authorization: `Bearer ${TOKEN}`, "content-type": "application/json" },
    body: JSON.stringify(cmds.map((c) => c.map(String))),
    ...(cache ? { cache: "force-cache" as const, next: { revalidate: cache.revalidate, tags: ["ranking"] } } : { cache: "no-store" as const }),
  });
  if (!res.ok) throw new Error(`redis ${res.status}`);
  return (await res.json()) as { result?: unknown; error?: string }[];
}

/** 1回の閲覧を記録する */
export async function recordView(slug: string) {
  if (!viewsEnabled) return;
  const { day, hour } = jst(new Date());
  await pipeline([
    ["ZINCRBY", `pv:h:${hour}`, 1, slug],
    ["EXPIRE", `pv:h:${hour}`, 26 * 3600],
    ["ZINCRBY", `pv:d:${day}`, 1, slug],
    ["EXPIRE", `pv:d:${day}`, 32 * 86400],
  ]);
}

export type RankWindow = "day" | "week" | "month";
export type Ranking = { updatedAt: string; lists: Record<RankWindow, { slug: string; views: number }[]> };

const TOP = 30; // 公開中でない記事を除いても10本残るよう、多めに取る

/** 3つの期間の上位を返す。同じ結果を5分間使い回す（全ページで共有） */
export async function topViewed(): Promise<Ranking | null> {
  if (!viewsEnabled) return null;
  // 5分刻みの時刻を本文に入れ、5分ごとに別の問い合わせにする（キャッシュの区切り）
  const slot = Math.floor(Date.now() / 300_000) * 300_000;
  const now = new Date(slot);
  const hours = Array.from({ length: 24 }, (_, i) => `pv:h:${jst(new Date(slot - i * 3600_000)).hour}`);
  const days = (n: number) => Array.from({ length: n }, (_, i) => `pv:d:${jst(new Date(slot - i * 86400_000)).day}`);
  const sets: [RankWindow, string[]][] = [["day", hours], ["week", days(7)], ["month", days(30)]];
  const cmds: Cmd[] = [];
  for (const [w, keys] of sets) {
    cmds.push(["ZUNIONSTORE", `rank:${w}`, keys.length, ...keys]);
    cmds.push(["EXPIRE", `rank:${w}`, 900]);
    cmds.push(["ZRANGE", `rank:${w}`, 0, TOP - 1, "REV", "WITHSCORES"]);
  }
  try {
    const out = await pipeline(cmds, { revalidate: 300 });
    const lists = {} as Ranking["lists"];
    sets.forEach(([w], i) => {
      const flat = (out[i * 3 + 2]?.result as string[] | undefined) ?? [];
      const rows: { slug: string; views: number }[] = [];
      for (let j = 0; j + 1 < flat.length; j += 2) rows.push({ slug: flat[j], views: Number(flat[j + 1]) });
      lists[w] = rows;
    });
    return { updatedAt: now.toISOString(), lists };
  } catch (e) {
    console.error("ranking:", e instanceof Error ? e.message : e);
    return null;
  }
}
