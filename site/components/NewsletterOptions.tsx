import { pickableCategories, pickableCountries } from "@/lib/newsletter-options";

/**
 * 購読の選択肢：配信頻度・国・カテゴリー（旧サイトの .sbd-nl-opt と同じ見た目）。
 * 国やカテゴリーを1つも選ばなければ「すべて」。フォームの値は plan / countries / categories
 */
export function NewsletterOptions({ idPrefix, defaultCountry }: { idPrefix: string; defaultCountry?: string }) {
  return (
    <>
      <fieldset className="sbd-nl-opt">
        <legend>配信頻度</legend>
        <label className="sbd-chip">
          <input type="radio" name="plan" value="daily" defaultChecked />
          <span>毎朝</span>
        </label>
        <label className="sbd-chip">
          <input type="radio" name="plan" value="weekly" />
          <span>週1回（月曜の朝）</span>
        </label>
      </fieldset>
      <fieldset className="sbd-nl-opt" aria-describedby={`${idPrefix}-c-note`}>
        <legend>
          国<small id={`${idPrefix}-c-note`}>（選ばなければ6か国すべて）</small>
        </legend>
        {pickableCountries.map((c) => (
          <label className="sbd-chip" key={c.slug}>
            <input type="checkbox" name="countries" value={c.slug} defaultChecked={c.slug === defaultCountry} />
            <span>{c.name}</span>
          </label>
        ))}
      </fieldset>
      <fieldset className="sbd-nl-opt" aria-describedby={`${idPrefix}-g-note`}>
        <legend>
          カテゴリー<small id={`${idPrefix}-g-note`}>（選ばなければすべて）</small>
        </legend>
        {pickableCategories.map((c) => (
          <label className="sbd-chip" key={c.slug}>
            <input type="checkbox" name="categories" value={c.slug} />
            <span>{c.name}</span>
          </label>
        ))}
      </fieldset>
    </>
  );
}

/** フォームの値を、/api/subscribe/ に送る形にする */
export function subscribeBody(form: FormData) {
  return {
    email: form.get("email"),
    plan: form.get("plan"),
    countries: form.getAll("countries"),
    categories: form.getAll("categories"),
    website: form.get("website"),
  };
}
