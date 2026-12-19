import Link from "next/link";
import { episodeLabel, freeEpisodes, novelPath, pagePath, volumes, works } from "@/lib/novels";
import { ContinueLink } from "./ContinueLink";

/** トップページの小説の帯。いまは1作品なので、その作品を大きく出す */
export function NovelBanner() {
  const w = works[0];
  if (!w) return null;
  const labels = Object.fromEntries(w.episodes.map((e) => [e.file, episodeLabel(e)]));
  const free = freeEpisodes(w).length;
  return (
    <section className="novel-band" aria-label="小説">
      <h2 className="fp-head"><span>小説</span></h2>
      <div className="novel-band-inner">
        <Link href={novelPath(w)} className="novel-band-cover" tabIndex={-1} aria-hidden>
          {w.cover && <img src={w.cover} alt="" width={800} height={1200} loading="lazy" decoding="async" />}
        </Link>
        <div className="novel-band-body">
          <p className="novel-kicker">ビジネス小説　全{volumes(w).length}巻・{w.episodes.length}話を公開中</p>
          <h3><Link href={novelPath(w)}>{w.title}</Link></h3>
          <p className="novel-catch">{w.catch}</p>
          <p className="novel-band-text">{w.synopsis.join("")}</p>
          <p className="novel-band-note">第{free}話までは登録なしで読めます。続きは無料のメール登録で。</p>
          <div className="novel-actions">
            <ContinueLink work={w.slug} labels={labels} firstHref={pagePath(w, w.episodes[0])} className="novel-btn novel-btn-main" />
            <Link href={novelPath(w)} className="novel-btn">目次・登場人物</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
