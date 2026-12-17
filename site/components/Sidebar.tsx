import { Promo } from "./Promo";
import { Ranking } from "./Ranking";
import { SubscribeForm } from "./SubscribeForm";

/**
 * 右の列（旧サイトの .sidebar）。
 *  - 一覧のページ：よく読まれている記事、大相撲のバナー（追従）、メールの購読欄
 *  - 記事のページ：よく読まれている記事、VRITIMES のバナー（PC は縦長・追従、スマホは下に正方形）
 */
export function Sidebar({ variant = "list" }: { variant?: "list" | "article" }) {
  return (
    <aside className="sidebar">
      <Ranking />
      {variant === "list" ? (
        <>
          <Promo slot="side" />
          <SubscribeForm />
        </>
      ) : (
        <>
          <Promo slot="article-side" />
          <Promo slot="sp-bottom" />
        </>
      )}
    </aside>
  );
}
