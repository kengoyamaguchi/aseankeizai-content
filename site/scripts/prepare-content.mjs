// ビルドの前に、リポジトリの記事・分類・展示会・画像をサイト用に用意する。
// 記事の正はリポジトリ直下の articles/。ここでは読みやすい形にまとめ直すだけで、中身は変えない。
// WordPress にしか無かった旧記事・固定ページ・企業図鑑・用語集は legacy/ にあり、同じ形にまとめて足す。
//   generated/articles.json  … 全記事（本文つき）。公開時刻の判定は描画のときに行う
//   generated/taxonomy.json  … 国と分野（URL の slug は WordPress と同じもの）
//   generated/pages.json     … 固定ページ・企業図鑑・用語集（WordPress の HTML のまま）
//   generated/events.json    … 展示会カレンダー
//   public/images/           … ../images をそのまま写す（記事の図版とイラスト）
//   public/wp-content/uploads/ … ../legacy/uploads を写す（旧記事の画像。URL を旧サイトと同じにする）
import { readFileSync, writeFileSync, mkdirSync, readdirSync, existsSync, cpSync, rmSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const SITE = dirname(dirname(fileURLToPath(import.meta.url)));
const ROOT = dirname(SITE);
const OUT = join(SITE, "generated");
const LEGACY = join(ROOT, "legacy");
mkdirSync(OUT, { recursive: true });

const readJson = (p) => JSON.parse(readFileSync(p, "utf8"));
const jsonFiles = (dir) => (existsSync(dir) ? readdirSync(dir).filter((f) => f.endsWith(".json")) : []);

const RAW_PREFIX = /^https:\/\/raw\.githubusercontent\.com\/[^/]+\/[^/]+\/[^/]+\/images\//;

// 1. GitHub の記事（正）
const articles = [];
for (const day of readdirSync(join(ROOT, "articles")).sort()) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(day)) continue;
  for (const file of jsonFiles(join(ROOT, "articles", day))) {
    const a = readJson(join(ROOT, "articles", day, file));
    // 画像は GitHub の raw URL ではなく、サイト自身の /images/ から配る
    if (a.heroImage) a.heroImage = a.heroImage.replace(RAW_PREFIX, "/images/");
    articles.push(a);
  }
}
const repoSlugs = new Set(articles.map((a) => a.slug));

// 2. WordPress にしか無かった旧記事（2026年9〜11月、朝・週間のまとめ）
let legacyCount = 0;
for (const file of jsonFiles(join(LEGACY, "posts"))) {
  const p = readJson(join(LEGACY, "posts", file));
  if (repoSlugs.has(p.slug)) continue; // GitHub に同じ記事があればそちらを使う
  articles.push({
    slug: p.slug,
    title: p.title,
    seoTitle: p.title,
    lead: p.lead,
    seoDescription: p.lead.slice(0, 120),
    summaryHtml: "",
    bodyHtml: p.bodyHtml,
    country: p.country,
    category: p.category ?? (p.kind === "weekly" ? "週間ASEAN経済ニュースまとめ" : p.kind === "morning" ? "まとめ" : null),
    articleType: "news",
    tags: p.tags,
    sources: [],
    publishAt: p.publishAt,
    heroImage: p.heroImage ?? undefined,
    legacy: true,
  });
  legacyCount++;
}

// slug の重複は validate.py が止めるが、念のためビルドでも落とす
const seen = new Set();
for (const a of articles) {
  if (seen.has(a.slug)) throw new Error(`slug が重複しています: ${a.slug}`);
  seen.add(a.slug);
}
articles.sort((x, y) => (x.publishAt < y.publishAt ? 1 : -1));
writeFileSync(join(OUT, "articles.json"), JSON.stringify({ articles }));

// 3. 国と分野。URL の slug は WordPress のものを使う（検索順位と外部リンクを保つ）
const taxonomy = readJson(join(ROOT, "taxonomy.json"));
const wpCats = existsSync(join(LEGACY, "categories.json")) ? readJson(join(LEGACY, "categories.json")) : [];
const wpSlugByName = new Map(wpCats.map((c) => [c.name, c.slug]));
const countries = taxonomy.countries.map(({ name, slug }) => ({ name, slug: wpSlugByName.get(name) ?? slug }));
const categories = taxonomy.categories.map(({ name, slug }) => ({ name, slug: wpSlugByName.get(name) ?? slug, altSlug: slug }));
for (const [name, slug, label] of [["まとめ", "morning", "朝のまとめ"], ["週間ASEAN経済ニュースまとめ", "weekly", "週間まとめ"]]) {
  if (articles.some((a) => a.category === name)) categories.push({ name, slug, label, digest: true });
}
writeFileSync(join(OUT, "taxonomy.json"), JSON.stringify({ countries, categories }));

// 4. 固定ページ・企業図鑑・用語集
const pages = {};
for (const folder of ["pages", "companies", "glossary"]) {
  pages[folder] = jsonFiles(join(LEGACY, folder)).map((f) => {
    const { slug, title, html } = readJson(join(LEGACY, folder, f));
    return { slug, title, html };
  });
}
writeFileSync(join(OUT, "pages.json"), JSON.stringify(pages));
writeFileSync(
  join(OUT, "wp-ids.json"),
  existsSync(join(LEGACY, "wp-ids.json")) ? readFileSync(join(LEGACY, "wp-ids.json")) : "{}",
);

// よく読まれている記事：旧サイトの最後の集計
writeFileSync(
  join(OUT, "ranking.json"),
  existsSync(join(LEGACY, "ranking.json")) ? readFileSync(join(LEGACY, "ranking.json")) : '{"updated":"","lists":{}}',
);

const eventsPath = join(ROOT, "trade-shows", "events.json");
writeFileSync(join(OUT, "events.json"), existsSync(eventsPath) ? readFileSync(eventsPath) : '{"events":[]}');

// 5. 画像
const imgOut = join(SITE, "public", "images");
rmSync(imgOut, { recursive: true, force: true });
cpSync(join(ROOT, "images"), imgOut, { recursive: true });
const upOut = join(SITE, "public", "wp-content", "uploads");
rmSync(upOut, { recursive: true, force: true });
if (existsSync(join(LEGACY, "uploads"))) cpSync(join(LEGACY, "uploads"), upOut, { recursive: true });

console.log(
  `prepare-content: 記事 ${articles.length} 本（うち旧サイトから ${legacyCount} 本）、` +
    `固定ページ ${pages.pages.length}、企業 ${pages.companies.length}、用語 ${pages.glossary.length}`,
);
