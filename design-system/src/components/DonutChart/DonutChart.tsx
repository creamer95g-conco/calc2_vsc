import styles from "./DonutChart.module.css";

export interface DonutChartDatum {
  label: string;
  value: number;
  color: string;
}

export interface DonutChartProps {
  title?: string;
  data: DonutChartDatum[];
  size?: number;
  thickness?: number;
}

export function DonutChart({ title, data, size = 120, thickness = 20 }: DonutChartProps) {
  const total = data.reduce((sum, d) => sum + d.value, 0) || 1;
  const radius = (size - thickness) / 2;
  const circumference = 2 * Math.PI * radius;

  let offset = 0;
  const segments = data.map((d) => {
    const fraction = d.value / total;
    const dash = fraction * circumference;
    const segment = { ...d, dash, offset };
    offset += dash;
    return segment;
  });

  return (
    <div className={styles.wrapper}>
      {title && <p className={styles.title}>{title}</p>}
      <div className={styles.body}>
        <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
          <g transform={`rotate(-90 ${size / 2} ${size / 2})`}>
            {segments.map((s) => (
              <circle
                key={s.label}
                cx={size / 2}
                cy={size / 2}
                r={radius}
                fill="none"
                stroke={s.color}
                strokeWidth={thickness}
                strokeDasharray={`${s.dash} ${circumference - s.dash}`}
                strokeDashoffset={-s.offset}
              />
            ))}
          </g>
        </svg>
        <div className={styles.legend}>
          {data.map((d) => (
            <div key={d.label} className={styles.legendRow}>
              <span className={styles.legendLabel}>
                <span className={styles.dot} style={{ background: d.color }} />
                {d.label}
              </span>
              <span>{((d.value / total) * 100).toFixed(1)}%</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
