import type { Article } from "@/lib/content";
import styles from "./ui.module.css";

/** 本文の中の数字の囲みと棒グラフ。今の画像の図版の代わりに HTML と SVG で描く */
export function DataBox({ article }: { article: Article }) {
  const { dataFigure, dataLabel, dataSource, chart } = article;
  if (!dataFigure && !chart) return null;
  const bars = chart?.bars ?? [];
  const max = Math.max(...bars.map((b) => Math.abs(b.value)), 1);
  const w = 520;
  const barH = 26;
  const gap = 10;
  const labelW = 80;
  const valueW = 80;
  const h = bars.length * (barH + gap);
  return (
    <figure className={styles.dataBox}>
      {dataFigure && (
        <div className={styles.dataFigure}>
          <strong>{dataFigure}</strong>
          {dataLabel && <span>{dataLabel}</span>}
        </div>
      )}
      {bars.length > 0 && (
        <svg viewBox={`0 0 ${w} ${h}`} role="img" aria-label={dataLabel ?? "グラフ"} className={styles.chart}>
          {bars.map((b, i) => {
            const y = i * (barH + gap);
            const bw = ((w - labelW - valueW) * Math.abs(b.value)) / max;
            return (
              <g key={i}>
                <text x={labelW - 8} y={y + barH * 0.7} textAnchor="end" fontSize="14">
                  {b.label}
                </text>
                <rect x={labelW} y={y} width={Math.max(bw, 2)} height={barH} rx="3" fill="var(--navy)" />
                <text x={labelW + bw + 8} y={y + barH * 0.7} fontSize="14" fontWeight="700">
                  {b.display}
                </text>
              </g>
            );
          })}
        </svg>
      )}
      {dataSource && <figcaption>出典：{dataSource}</figcaption>}
    </figure>
  );
}
