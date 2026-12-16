import promos from "@/content/promos.json";
import styles from "./ui.module.css";

type PromoItem = {
  id: string;
  label: string;
  title: string;
  text: string;
  cta: string;
  url: string;
  image: string | null;
  startsAt?: string;
  endsAt?: string;
};
export type PromoSlot = "article" | "sidebar" | "mobile-bottom";

function pick(slot: PromoSlot): PromoItem | undefined {
  const now = Date.now();
  const items = ((promos.slots as Record<string, PromoItem[]>)[slot] ?? []).filter(
    (p) => (!p.startsAt || Date.parse(p.startsAt) <= now) && (!p.endsAt || Date.parse(p.endsAt) > now),
  );
  if (items.length === 0) return undefined;
  // ページは ISR で作り直されるので、作り直しのたびに1件を選ぶ
  return items[Math.floor(now / 300_000) % items.length];
}

/** 自社広告の枠。広告であることが分かるよう、必ず「PR」と出す */
export function Promo({ slot }: { slot: PromoSlot }) {
  const p = pick(slot);
  if (!p) return null;
  return (
    <aside className={`${styles.promo} ${styles[`promo-${slot}`]}`} aria-label="広告">
      <a href={p.url} rel="sponsored noopener" target="_blank" data-promo-id={p.id}>
        <span className={styles.promoLabel}>{p.label || "PR"}</span>
        {p.image && <img src={p.image} alt="" className={styles.promoImage} loading="lazy" />}
        <strong>{p.title}</strong>
        {p.text && <span className={styles.promoText}>{p.text}</span>}
        <span className={styles.promoCta}>{p.cta} →</span>
      </a>
    </aside>
  );
}
