import data from "@/generated/pages.json";

// 旧サイト（WordPress）から移した固定ページ・企業図鑑・用語集。HTML は表示の前に cleanLegacyHtml で消毒する
export type WpPage = { slug: string; title: string; html: string };
const pages = data as Record<"pages" | "companies" | "glossary", WpPage[]>;

export const fixedPage = (slug: string) => pages.pages.find((p) => p.slug === slug);
export const companies = pages.companies;
export const glossary = pages.glossary;
export const company = (slug: string) => pages.companies.find((p) => p.slug === slug);
export const term = (slug: string) => pages.glossary.find((p) => p.slug === slug);
