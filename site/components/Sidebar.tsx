import { Promo } from "./Promo";
import { JapanNewsBox, JapanNewsPopularBox } from "./JapanNewsBox";
import { SubscribeForm } from "./SubscribeForm";

/**
 * 右の列（旧サイトの .sidebar）。
 *  - 一覧のページ：日本企業ニュース（人気と新着）、大相撲のバナー（追従）、メールの購読欄
 *  - 記事のページ：日本企業ニュース（人気と新着）、VRITIMES のバナー（PC は縦長・追従、スマホは下に正方形）
 *  - 日本企業ニュースのページでは、同じ一覧が並ぶので新着は出さず、人気だけにする（japanNews={false}）
 */
export function Sidebar({ variant = "list", japanNews = true }: { variant?: "list" | "article"; japanNews?: boolean }) {
  return (
    <aside className="sidebar">
      {japanNews ? <JapanNewsBox /> : <JapanNewsPopularBox />}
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
