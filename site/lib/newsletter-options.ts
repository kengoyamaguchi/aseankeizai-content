// 購読で選べる国とカテゴリー。画面（ブラウザ）でも使うので、記事データを読み込まない小さなファイルに分けている
import taxonomy from "@/generated/taxonomy.json";

type Term = { name: string; slug: string; digest?: boolean };

export const pickableCountries: Term[] = taxonomy.countries;
/** 「まとめ」の記事は選ばせない */
export const pickableCategories: Term[] = (taxonomy.categories as Term[]).filter((c) => !c.digest);
