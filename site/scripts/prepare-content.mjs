// ビルドの前に、リポジトリの記事・分類・展示会・画像をサイト用に用意する。
// 記事の正はリポジトリ直下の articles/。ここでは読みやすい形にまとめ直すだけで、中身は変えない。
//   generated/articles.json  … 全記事（本文つき）。公開時刻の判定は描画のときに行う
//   generated/taxonomy.json  … 国と分野
//   generated/events.json    … 展示会カレンダー
//   public/images/           … ../images をそのまま写す（記事の図版とイラスト）
import { readFileSync, writeFileSync, mkdirSync, readdirSync, existsSync, cpSync, rmSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const SITE = dirname(dirname(fileURLToPath(import.meta.url)));
const ROOT = dirname(SITE);
const OUT = join(SITE, "generated");
mkdirSync(OUT, { recursive: true });

const RAW_PREFIX = /^https:\/\/raw\.githubusercontent\.com\/[^/]+\/[^/]+\/[^/]+\/images\//;

const articles = [];
for (const day of readdirSync(join(ROOT, "articles")).sort()) {
  const dir = join(ROOT, "articles", day);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(day)) continue;
  for (const file of readdirSync(dir)) {
    if (!file.endsWith(".json")) continue;
    const a = JSON.parse(readFileSync(join(dir, file), "utf8"));
    // 画像は GitHub の raw URL ではなく、サイト自身の /images/ から配る
    if (a.heroImage) a.heroImage = a.heroImage.replace(RAW_PREFIX, "/images/");
    articles.push(a);
  }
}

// slug の重複は validate.py が止めるが、念のためビルドでも落とす
const seen = new Set();
for (const a of articles) {
  if (seen.has(a.slug)) throw new Error(`slug が重複しています: ${a.slug}`);
  seen.add(a.slug);
}
articles.sort((x, y) => (x.publishAt < y.publishAt ? 1 : -1));

// WordPress 時代に「この時刻より前の記事は公開しない」と決めていた線。新サイトでも引き継ぐ
const publishFromPath = join(ROOT, "config", "publish_from.txt");
const publishFrom = existsSync(publishFromPath) ? readFileSync(publishFromPath, "utf8").trim() : null;

writeFileSync(join(OUT, "articles.json"), JSON.stringify({ publishFrom, articles }));
writeFileSync(join(OUT, "taxonomy.json"), readFileSync(join(ROOT, "taxonomy.json")));
const eventsPath = join(ROOT, "trade-shows", "events.json");
writeFileSync(join(OUT, "events.json"), existsSync(eventsPath) ? readFileSync(eventsPath) : '{"events":[]}');

const imgOut = join(SITE, "public", "images");
rmSync(imgOut, { recursive: true, force: true });
cpSync(join(ROOT, "images"), imgOut, { recursive: true });

console.log(`prepare-content: 記事 ${articles.length} 本、公開開始 ${publishFrom ?? "（指定なし）"}`);
