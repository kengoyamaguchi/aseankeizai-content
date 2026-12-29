import { Promo } from "./Promo";
import { JapanNewsBox } from "./JapanNewsBox";
import { PopularBox } from "./PopularBox";
import { SubscribeForm } from "./SubscribeForm";

/**
 * 右の列（旧サイトの .sidebar）。
 *  - 一覧のページ：よく読まれている記事、日本企業ニュースの新着、大相撲のバナー（追従）、メールの購読欄
 *  - 記事のページ：よく読まれている記事、日本企業ニュースの新着、VRITIMES のバナー（PC は縦長・追従、スマホは下に正方形）
 *  - 日本企業ニュースのページでは、同じ一覧が並ぶので新着の枠を出さない（japanNews={false}）
 */
export function Sidebar({ variant = "list", japanNews = true }: { variant?: "list" | "article"; japanNews?: boolean }) {
  return (
    <aside className="sidebar">
      <PopularBox />
      {japanNews && <JapanNewsBox />}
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
