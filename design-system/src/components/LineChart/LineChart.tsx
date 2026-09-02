import { ReactNode, useMemo } from "react";
import styles from "./LineChart.module.css";
import { colors } from "../../tokens";

export interface LineChartSeries {
  name: string;
  color?: string;
  dashed?: boolean;
  fill?: boolean;
  data: number[];
}

export interface LineChartProps {
  categories: string[];
  series: LineChartSeries[];
  yLabels?: string[];
  title?: ReactNode;
  tabs?: string[];
  activeTab?: string;
  height?: number;
}

const WIDTH = 600;

function smoothPath(points: [number, number][]) {
  if (points.length === 0) return "";
  let d = `M ${points[0][0]},${points[0][1]}`;
  for (let i = 1; i < points.length; i++) {
    const [x0, y0] = points[i - 1];
    const [x1, y1] = points[i];
    const cpx = (x0 + x1) / 2;
    d += ` C ${cpx},${y0} ${cpx},${y1} ${x1},${y1}`;
  }
  return d;
}

export function LineChart({
  categories,
  series,
  yLabels,
  title,
  tabs,
  activeTab,
  height = 220,
}: LineChartProps) {
  const defaultColors = [colors.primary[600], colors.pastel.blue];

  const { paths, areaPath } = useMemo(() => {
    const max = Math.max(1, ...series.flatMap((s) => s.data));
    const stepX = categories.length > 1 ? WIDTH / (categories.length - 1) : WIDTH;

    const computed = series.map((s) => {
      const pts: [number, number][] = s.data.map((v, i) => [
        i * stepX,
        height - (v / max) * height,
      ]);
      return { series: s, path: smoothPath(pts), pts };
    });

    const fillTarget = computed.find((c) => c.series.fill) ?? computed[0];
    let area = "";
    if (fillTarget) {
      area =
        fillTarget.path +
        ` L ${fillTarget.pts[fillTarget.pts.length - 1][0]},${height} L 0,${height} Z`;
    }

    return { paths: computed, areaPath: area };
  }, [series, categories, height]);

  return (
    <div className={styles.wrapper}>
      <div className={styles.header}>
        {tabs?.map((tab) => (
          <span key={tab} className={[styles.tab, tab === activeTab && styles.tabActive].join(" ")}>
            {tab}
          </span>
        ))}
        {!tabs && title}
        <div className={styles.legend}>
          {series.map((s, i) => (
            <span key={s.name} className={styles.legendItem}>
              <span
                className={styles.legendDot}
                style={{ background: s.color ?? defaultColors[i % defaultColors.length] }}
              />
              {s.name}
            </span>
          ))}
        </div>
      </div>
      <div className={styles.body}>
        {yLabels && (
          <div className={styles.yAxis} style={{ height }}>
            {yLabels.map((label) => (
              <span key={label}>{label}</span>
            ))}
          </div>
        )}
        <div className={styles.chartArea}>
          <svg viewBox={`0 0 ${WIDTH} ${height}`} width="100%" height={height} preserveAspectRatio="none">
            <line x1={0} y1={height} x2={WIDTH} y2={height} stroke={colors.blackAlpha[10]} strokeWidth={1} />
            {areaPath && <path d={areaPath} fill={colors.blackAlpha[4]} stroke="none" />}
            {paths.map(({ series: s, path }, i) => (
              <path
                key={s.name}
                d={path}
                fill="none"
                stroke={s.color ?? defaultColors[i % defaultColors.length]}
                strokeWidth={2}
                strokeDasharray={s.dashed ? "4 4" : undefined}
                strokeLinecap="round"
              />
            ))}
          </svg>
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
