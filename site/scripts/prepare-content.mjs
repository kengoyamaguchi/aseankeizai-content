// ビルドの前に、リポジトリの記事・分類・展示会・画像をサイト用に用意する。
// 記事の正はリポジトリ直下の articles/。ここでは読みやすい形にまとめ直すだけで、中身は変えない。
// WordPress にしか無かった旧記事・固定ページ・企業図鑑・用語集は legacy/ にあり、同じ形にまとめて足す。
//   generated/articles.json  … 全記事（本文つき）。公開時刻の判定は描画のときに行う
//   generated/taxonomy.json  … 国と分野（URL の slug は WordPress と同じもの）
//   generated/pages.json     … 固定ページ・企業図鑑・用語集（WordPress の HTML のまま）
//   generated/events.json    … 展示会カレンダー
//   generated/japan-news.json … 日本企業ニュース（../japan-news/）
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

// 日本企業ニュース（../japan-news/YYYY-MM-DD/<slug>.json）。公開時刻の判定は描画のときに行う
const japanNews = [];
const JN = join(ROOT, "japan-news");
if (existsSync(JN)) {
  for (const day of readdirSync(JN).sort()) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(day)) continue;
    for (const file of jsonFiles(join(JN, day))) japanNews.push(readJson(join(JN, day, file)));
  }
}
for (const n of japanNews) {
  if (seen.has(n.slug)) throw new Error(`日本企業ニュースの slug が記事か他の件と重複しています: ${n.slug}`);
  seen.add(n.slug);
}
japanNews.sort((x, y) => (x.publishAt < y.publishAt ? 1 : -1));
writeFileSync(join(OUT, "japan-news.json"), JSON.stringify({ items: japanNews }));

const eventsPath = join(ROOT, "trade-shows", "events.json");
writeFileSync(join(OUT, "events.json"), existsSync(eventsPath) ? readFileSync(eventsPath) : '{"events":[]}');

// 5. 画像
const imgOut = join(SITE, "public", "images");
rmSync(imgOut, { recursive: true, force: true });
cpSync(join(ROOT, "images"), imgOut, { recursive: true });
const upOut = join(SITE, "public", "wp-content", "uploads");
rmSync(upOut, { recursive: true, force: true });
if (existsSync(join(LEGACY, "uploads"))) cpSync(join(LEGACY, "uploads"), upOut, { recursive: true });

// 6. 小説（../novels/<作品>/）。各話の HTML を <!--nextpage--> でページに分け、挿絵の場所をサイトの URL に替える
//   generated/novels.json … 作品・各話・ページの本文（本文はサーバーだけで読む。登録が要るページは API から渡す）
//   public/novels/<作品>/ … 挿絵・表紙
const NOVELS = join(ROOT, "novels");
const novelsOut = join(SITE, "public", "novels");
rmSync(novelsOut, { recursive: true, force: true });
const works = [];
if (existsSync(NOVELS)) {
  for (const slug of readdirSync(NOVELS).sort()) {
    const dir = join(NOVELS, slug);
    if (!existsSync(join(dir, "work.json"))) continue;
    const work = readJson(join(dir, "work.json"));
    if (work.slug !== slug) throw new Error(`novels/${slug}/work.json の slug がフォルダ名と違います`);
    const imgBase = `/novels/${slug}/images/`;
    work.episodes = work.episodes.map((e) => {
      const html = readFileSync(join(dir, "episodes", `${e.file}.html`), "utf8")
        .replace(/(<img\b[^>]*\bsrc=")images\//g, `$1${imgBase}`);
      const pages = html.split(/\s*<!--nextpage-->\s*/).map((p) => p.trim()).filter(Boolean);
      if (pages.length !== e.pages) throw new Error(`novels/${slug}/${e.file}: ページ数が work.json（${e.pages}）と違います（${pages.length}）`);
      // 場所（h2 の「2013年4月　シンガポール」）は、関連ニュースの国を決めるのに使う
      const places = [...html.matchAll(/<h2[^>]*>([^<]*)<\/h2>/g)].map((m) => m[1].trim());
      return { ...e, places, pages };
    });
    for (const g of work.gates ?? []) {
      const ep = work.episodes.find((e) => e.file === g.file);
      if (!ep || g.page < 1 || g.page > ep.pages.length) throw new Error(`novels/${slug}: 登録の位置 ${g.file} ${g.page} がありません`);
    }
    for (const k of ["cover", "thumb", "banner"]) if (work[k]) work[k] = imgBase + work[k];
    cpSync(join(dir, "images"), join(novelsOut, slug, "images"), { recursive: true });
    works.push(work);
  }
}
writeFileSync(join(OUT, "novels.json"), JSON.stringify({ works }));

// 7. 特集（../features/<特集>/）。feature.json に、特集のトップと各ページの本文（HTML）を足す
//   generated/features.json … 特集・ページ・本文（公開時刻より前のものも入る。出す・出さないは lib/features.ts が決める）
//   public/features/<特集>/images/ … イラスト
const FEATURES = join(ROOT, "features");
const featuresOut = join(SITE, "public", "features");
rmSync(featuresOut, { recursive: true, force: true });
const features = [];
if (existsSync(FEATURES)) {
  for (const slug of readdirSync(FEATURES).sort()) {
    const dir = join(FEATURES, slug);
    if (!existsSync(join(dir, "feature.json"))) continue;
    const feature = JSON.parse(readFileSync(join(dir, "feature.json"), "utf8"));
    if (feature.slug !== slug) throw new Error(`features/${slug}/feature.json の slug がフォルダー名と違います`);
    if (Number.isNaN(Date.parse(feature.publishAt))) throw new Error(`features/${slug}: publishAt が読めません`);
    const imgBase = `/features/${slug}/images/`;
    for (const k of ["cover", "og"]) {
      if (!feature[k]) continue;
      if (!existsSync(join(dir, "images", feature[k]))) throw new Error(`features/${slug}: images/${feature[k]} がありません`);
      feature[k] = imgBase + feature[k];
    }
    feature.hubHtml = readFileSync(join(dir, "hub.html"), "utf8");
    for (const p of feature.pages) {
      p.html = readFileSync(join(dir, "pages", `${p.slug}.html`), "utf8");
      if (p.hero) {
        if (!existsSync(join(dir, "images", p.hero))) throw new Error(`features/${slug}: images/${p.hero} がありません`);
        p.hero = imgBase + p.hero;
      }
    }
    if (existsSync(join(dir, "images"))) cpSync(join(dir, "images"), join(featuresOut, slug, "images"), { recursive: true });
    features.push(feature);
  }
}
// 新しい順
features.sort((a, b) => Date.parse(b.publishAt) - Date.parse(a.publishAt));
writeFileSync(join(OUT, "features.json"), JSON.stringify({ features }));

console.log(
  `prepare-content: 記事 ${articles.length} 本（うち旧サイトから ${legacyCount} 本）、` +
    `日本企業ニュース ${japanNews.length} 件、固定ページ ${pages.pages.length}、企業 ${pages.companies.length}、用語 ${pages.glossary.length}、` +
    `小説 ${works.length} 作品（${works.reduce((n, w) => n + w.episodes.length, 0)} 話）、特集 ${features.length} 本`,
);
