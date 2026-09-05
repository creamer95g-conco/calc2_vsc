import { CSSProperties, ReactNode } from "react";
import styles from "./StatCard.module.css";
import { colors } from "../../tokens";

export type StatCardTone = "brand" | "indigo" | "cyan" | "mint" | "blue" | "purple" | "green";

export interface StatCardProps {
  label: string;
  value: ReactNode;
  tone?: StatCardTone;
  deltaLabel?: string;
  trend?: "up" | "down";
}

const toneBackground: Record<StatCardTone, string> = {
  brand: colors.pastel.brand,
  indigo: colors.pastel.indigo,
  cyan: colors.pastel.cyan,
  mint: colors.pastel.mint,
  blue: colors.pastel.blue,
  purple: colors.pastel.purple,
  green: colors.pastel.green,
};

export function StatCard({ label, value, tone = "brand", deltaLabel, trend = "up" }: StatCardProps) {
  const style: CSSProperties = { background: toneBackground[tone] };
  return (
    <div className={styles.card} style={style}>
      <span className={styles.label}>{label}</span>
      <div className={styles.bottom}>
        <span className={styles.value}>{value}</span>
        {deltaLabel && (
          <span className={[styles.delta, trend === "down" ? styles.down : ""].join(" ")}>
            {deltaLabel} {trend === "down" ? "↘" : "↗"}
          </span>
        )}
      </div>
    </div>
  );
}
