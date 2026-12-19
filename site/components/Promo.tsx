import promos from "@/content/promos.json";

// 自社広告（PR 枠）。旧サイトと同じ場所・同じ見た目。広告と分かるよう、必ず「PR」と出す
type Img = { src: string; src2x?: string; width: number; height: number };
type PromoItem = { id: string; url: string; alt: string; image: Img; mobile?: Img; startsAt?: string; endsAt?: string };
export type PromoSlot = "top" | "side" | "feed" | "article-inline" | "article-side" | "sp-bottom";

// 旧サイトの class 名。大相撲は sumo-ad、VRITIMES は vria-ad
const CLASS: Record<PromoSlot, string> = {
  top: "sumo-ad sumo-ad--top",
  side: "sumo-ad sumo-ad--side",
  feed: "sumo-ad sumo-ad--feed",
  "article-inline": "vria-ad vria-ad--inline",
  "article-side": "vria-ad vria-ad--side",
  "sp-bottom": "vria-ad vria-ad--sp-bottom",
};

function pick(slot: PromoSlot): PromoItem | undefined {
  const now = Date.now();
  const items = ((promos.slots as Record<string, PromoItem[]>)[slot] ?? []).filter(
    (p) => (!p.startsAt || Date.parse(p.startsAt) <= now) && (!p.endsAt || Date.parse(p.endsAt) > now),
  );
  if (items.length === 0) return undefined;
  // ページは ISR で作り直されるので、作り直しのたびに1件を選ぶ
  return items[Math.floor(now / 300_000) % items.length];
}

const srcSet = (i: Img) => (i.src2x ? `${i.src} 1x, ${i.src2x} 2x` : undefined);

export function Promo({ slot, className = "" }: { slot: PromoSlot; className?: string }) {
  const p = pick(slot);
  if (!p) return null;
  const pr = slot.startsWith("article") || slot === "sp-bottom" ? "vria-ad__pr" : "sumo-ad__pr";
  return (
    <div className={`${CLASS[slot]} ${className}`.trim()}>
      <span className={pr}>PR</span>
      {/* サイトの中のページ（/ で始まる）は同じタブで開き、sponsored を付けない */}
      <a href={p.url} {...(p.url.startsWith("/") ? {} : { target: "_blank", rel: "noopener sponsored" })} data-promo-id={p.id}>
        <picture>
          {p.mobile && (
            <source media="(max-width: 767px)" srcSet={srcSet(p.mobile) ?? p.mobile.src} width={p.mobile.width} height={p.mobile.height} />
          )}
          <img
            src={p.image.src}
            srcSet={srcSet(p.image)}
            width={p.image.width}
            height={p.image.height}
            alt={p.alt}
            loading={slot === "top" ? undefined : "lazy"}
            decoding="async"
          />
        </picture>
      </a>
    </div>
  );
}
