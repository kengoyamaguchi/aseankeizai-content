// 東南アジア企業のインタビュー応募フォーム（/partner-interview/）の項目定義。
// 画面（PartnerInterviewForm）と受け口（/api/partner-interview/）が同じ定義を使う。
// 項目と文面は旧サイト（WordPress）のフォームと同じ。label は応募者向けの英語、ja は編集部へのメール用。

export type Option = { value: string; label: string };
export type Field = {
  name: string;
  label: string;
  ja: string;
  type: "text" | "url" | "email" | "number" | "textarea" | "select" | "radio" | "checkbox";
  required?: boolean;
  help?: string;
  max?: number;
  placeholder?: string;
  options?: Option[];
};
export type Section = { title: string; ja: string; note?: string; fields: Field[] };

const select = (pairs: [string, string][]): Option[] => pairs.map(([value, label]) => ({ value, label }));

export const SECTIONS: Section[] = [
  {
    title: "1. About your company",
    ja: "会社について",
    note: "Published with your company name.",
    fields: [
      { name: "company_name", label: "Company name (legal name)", ja: "会社名（正式）", type: "text", required: true, max: 200 },
      { name: "brand_name", label: "Brand or short name, if different", ja: "ブランド名・略称", type: "text", max: 200 },
      { name: "website", label: "Website", ja: "ウェブサイト", type: "url", required: true, max: 300, placeholder: "https://" },
      {
        name: "country", label: "Country of headquarters", ja: "本社の国", type: "select", required: true,
        options: select([["id", "Indonesia"], ["vn", "Vietnam"], ["th", "Thailand"], ["ph", "Philippines"], ["my", "Malaysia"], ["sg", "Singapore"]]),
      },
      { name: "city", label: "City", ja: "都市", type: "text", max: 100 },
      {
        name: "industry", label: "Industry", ja: "業種", type: "select", required: true,
        options: select([
          ["saas", "Software / SaaS / IT"], ["manufacturing", "Manufacturing"], ["food", "Food and agriculture"],
          ["logistics", "Logistics"], ["energy", "Energy and environment"], ["healthcare", "Healthcare"],
          ["hr_education", "HR and education"], ["retail", "Retail and consumer goods"], ["finance", "Finance and fintech"],
          ["property", "Real estate and construction"], ["other", "Other"],
        ]),
      },
      { name: "founded", label: "Year founded", ja: "設立年", type: "number", max: 4 },
      {
        name: "employees", label: "Number of employees", ja: "従業員数", type: "select", required: true,
        options: select([["1-10", "1–10"], ["11-50", "11–50"], ["51-200", "51–200"], ["201-500", "201–500"], ["501-1000", "501–1,000"], ["1001+", "More than 1,000"]]),
      },
      {
        name: "revenue", label: "Annual revenue (USD)", ja: "年間売上（米ドル）", type: "select", required: true, help: "We publish only the range.",
        options: select([
          ["u100k", "Under 100,000"], ["100k-1m", "100,000 – 1 million"], ["1m-5m", "1 – 5 million"], ["5m-20m", "5 – 20 million"],
          ["20m-100m", "20 – 100 million"], ["100m+", "Over 100 million"], ["na", "Prefer not to say"],
        ]),
      },
      { name: "business", label: "What does your company do?", ja: "事業内容", type: "textarea", required: true, max: 800, help: "Two or three sentences: your product or service, and what makes it different." },
      { name: "customers", label: "Who are your main customers, and roughly how many?", ja: "主な顧客と数", type: "textarea", required: true, max: 500 },
    ],
  },
  {
    title: "2. The partnership you are looking for",
    ja: "求める提携",
    note: "Published with your company name.",
    fields: [
      {
        name: "partnership_types", label: "What kind of partnership do you want? (choose all that apply)", ja: "提携の形", type: "checkbox", required: true,
        options: select([
          ["distribution", "Japanese products to sell in our country (we act as distributor or agent)"],
          ["sell_in_japan", "A partner to sell our product in Japan"], ["technology", "Technology or system partnership"],
          ["manufacturing", "Contract manufacturing / OEM"], ["investment", "Investment into our company"],
          ["joint_venture", "Joint venture"], ["other", "Other"],
        ]),
      },
      { name: "partner_wanted", label: "What kind of Japanese company are you looking for?", ja: "探している日本企業", type: "textarea", required: true, max: 800, help: "Industry, products, size. The more specific, the better." },
      { name: "offer", label: "What can you offer a Japanese partner?", ja: "日本企業に提供できるもの", type: "textarea", required: true, max: 800, help: "For example: customers, sales channels, licences, factories, local know-how." },
      { name: "start_with", label: "How would you like to start?", ja: "始め方の希望", type: "textarea", max: 500, help: "For example: a pilot with two customers, a sample order, a first meeting online." },
      {
        name: "japan_experience", label: "Have you done business with Japanese companies?", ja: "日本企業との取引経験", type: "radio", required: true,
        options: select([["current", "Yes, currently"], ["past", "Yes, in the past"], ["no", "No"]]),
      },
      { name: "japan_experience_detail", label: "If yes, what kind of business? (company names only if you may share them)", ja: "取引の内容", type: "textarea", max: 500 },
    ],
  },
  {
    title: "3. Interview",
    ja: "インタビュー",
    note: "Our editors will turn these answers into an article. We will send you the article to check before it is published.",
    fields: [
      { name: "why_japan", label: "Why do you want to work with Japanese companies?", ja: "日本企業と組みたい理由", type: "textarea", required: true, max: 1200 },
      { name: "concerns", label: "What worries you about working with Japanese companies, or what was difficult in the past?", ja: "懸念・過去の苦労", type: "textarea", max: 1200, help: "Honest answers help Japanese readers. You may skip this." },
      { name: "message_to_japan", label: "A short message to Japanese companies (one to three sentences)", ja: "日本企業へのメッセージ", type: "textarea", max: 400 },
    ],
  },
  {
    title: "4. Market insight (anonymous)",
    ja: "市場の実感（匿名・集計のみ）",
    note: "We publish these answers only as combined statistics across many companies. Your company name will never be shown next to them. All questions are optional.",
    fields: [
      { name: "anon_salary_role", label: "Your most common job role", ja: "最も多い職種", type: "text", max: 200, help: "For example: software engineer, sales staff, factory operator." },
      { name: "anon_salary", label: "Typical monthly salary for a mid-level person in that role (local currency)", ja: "その職種の中堅の月給（現地通貨）", type: "text", max: 100, help: "For example: IDR 15,000,000" },
      {
        name: "anon_raise", label: "Expected average pay rise next year", ja: "来年の平均昇給率の見込み", type: "select",
        options: select([["0-3", "0–3%"], ["3-5", "3–5%"], ["5-8", "5–8%"], ["8-12", "8–12%"], ["12+", "More than 12%"], ["dk", "Not sure"]]),
      },
      {
        name: "anon_hiring_time", label: "How long does it take to hire a mid-level person?", ja: "中堅の採用にかかる期間", type: "select",
        options: select([["u1", "Less than 1 month"], ["1-2", "1–2 months"], ["2-3", "2–3 months"], ["3+", "More than 3 months"]]),
      },
      { name: "anon_vs_rivals", label: "In your industry, how do Japanese companies compare with Chinese and Korean companies?", ja: "日本企業と中国・韓国企業の比較", type: "textarea", max: 1000, help: "Where are they stronger, and where do they lose?" },
      { name: "anon_challenge", label: "What is the biggest challenge for businesses in your market over the next 12 months?", ja: "今後12か月の最大の課題", type: "textarea", max: 800 },
    ],
  },
  {
    title: "5. Photos and video",
    ja: "写真・動画",
    note: "Optional, but articles with photos are read much more.",
    fields: [
      { name: "photo_captions", label: "Photo captions (one line per photo, in the same order)", ja: "写真の説明", type: "textarea", max: 800 },
      { name: "video_url", label: "Video link (YouTube, Google Drive, etc.)", ja: "動画のリンク", type: "url", max: 500, placeholder: "https://", help: "Please make sure the link can be opened without signing in." },
    ],
  },
  {
    title: "6. Contact person",
    ja: "担当者（非公開）",
    note: "Not published. We use this to send you the article for checking and to pass on inquiries from Japanese companies.",
    fields: [
      { name: "contact_name", label: "Your name", ja: "氏名", type: "text", required: true, max: 100 },
      { name: "contact_title", label: "Job title", ja: "役職", type: "text", required: true, max: 100 },
      { name: "contact_email", label: "Email", ja: "メール", type: "email", required: true, max: 254 },
      { name: "contact_phone", label: "Phone or WhatsApp", ja: "電話・WhatsApp", type: "text", max: 50 },
      {
        name: "meeting_languages", label: "Languages your team can use in meetings", ja: "商談で使える言語", type: "checkbox",
        options: select([["en", "English"], ["ja", "Japanese"], ["local", "Local language only"]]),
      },
      {
        name: "decision_maker", label: "Who decides on partnerships?", ja: "提携の決定者", type: "radio", required: true,
        options: select([["me", "I decide"], ["intro", "I can introduce the person who decides"], ["unsure", "Not sure yet"]]),
      },
      {
        name: "heard_from", label: "How did you hear about us?", ja: "本紙を知ったきっかけ", type: "select",
        options: select([["vritimes", "VRITimes"], ["expo", "B2B Tech Asia Expo"], ["vri_staff", "VRIGroup staff"], ["other", "Other"]]),
      },
    ],
  },
];

export const CONSENTS = [
  { name: "consent_review", required: true, ja: "記事化と掲載前確認の了承", label: "I understand that the editors will edit my answers into an article in Japanese and send it to me for checking before it is published." },
  { name: "consent_media", required: false, ja: "写真・動画の利用許諾", label: "You may use the photos and video I provide on aseankeizai.jp, its newsletter and its social media accounts. (Required if you send photos or a video.)" },
  { name: "consent_privacy", required: true, ja: "個人情報の扱いへの同意", label: "I agree to the privacy notice below." },
] as const;

// 写真。Vercel の関数は1リクエスト4.5MBまでなので、ブラウザで縮小してから送る
export const PHOTO_MAX_COUNT = 5;
export const PHOTO_MAX_EDGE = 1600; // 長辺のピクセル
export const PHOTO_MAX_BYTES = 800 * 1024; // 縮小後の1枚
export const PHOTO_SOURCE_MAX_BYTES = 5 * 1024 * 1024; // 縮小前の1枚（旧フォームと同じ）

export const ALL_FIELDS = SECTIONS.flatMap((s) => s.fields);
