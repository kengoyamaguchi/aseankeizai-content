// ステップ2（3つの質問）の選択肢。画面（components/novel/NovelGate.tsx）と API（/api/novel/profile/）で同じものを使う
export const PROBLEMS = [
  "パートナー・代理店探し",
  "販促・集客",
  "採用・人材",
  "市場・国の調査",
  "会社設立・許認可",
  "特になし",
] as const;
export const NO_PROBLEM = "特になし";

export const INDUSTRIES = ["製造業", "商社・卸", "IT・通信", "金融・保険", "建設・不動産", "小売・サービス", "その他"] as const;

export const ROLES = ["担当", "課長クラス", "部長クラス以上", "経営者・役員"] as const;

export type Newsletter = "none" | "daily" | "weekly";

/** 登録画面に出す同意の文言の版。文言を変えたら日付を替える（同意の記録に残る） */
export const CONSENT_VERSION = "2026-12-19";
