import styles from "./StackedBarChart.module.css";

export interface StackedBarSeries {
  name: string;
  color: string;
  data: number[];
}

export interface StackedBarChartProps {
  title?: string;
  categories: string[];
  series: StackedBarSeries[];
  yLabels?: string[];
  height?: number;
}

export function StackedBarChart({
  title,
  categories,
  series,
  yLabels,
  height = 220,
}: StackedBarChartProps) {
  const totals = categories.map((_, i) => series.reduce((sum, s) => sum + (s.data[i] ?? 0), 0));
  const max = Math.max(1, ...totals);

  return (
    <div className={styles.wrapper}>
      {title && <p className={styles.title}>{title}</p>}
      <div className={styles.body}>
        {yLabels && (
          <div className={styles.yAxis} style={{ height }}>
            {yLabels.map((label) => (
              <span key={label}>{label}</span>
            ))}
          </div>
        )}
        <div className={styles.chartArea}>
          <div className={styles.bars} style={{ height }}>
            {categories.map((cat, i) => (
              <div key={cat} className={styles.barColumn} style={{ height }}>
                {series.map((s) => {
                  const value = s.data[i] ?? 0;
                  const segHeight = (value / max) * height;
                  return (
                    <div
                      key={s.name}
                      className={styles.segment}
                      style={{ height: segHeight, background: s.color }}
                    />
                  );
                })}
              </div>
            ))}
          </div>
          <div className={styles.xAxis}>
            {categories.map((c) => (
              <span key={c}>{c}</span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
