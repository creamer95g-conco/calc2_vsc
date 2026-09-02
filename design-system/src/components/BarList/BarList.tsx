import styles from "./BarList.module.css";

export interface BarListItem {
  label: string;
  value: number;
}

export interface BarListProps {
  title?: string;
  items: BarListItem[];
}

export function BarList({ title, items }: BarListProps) {
  const max = Math.max(1, ...items.map((i) => i.value));
  return (
    <div className={styles.wrapper}>
      {title && <p className={styles.title}>{title}</p>}
      {items.map((item) => (
        <div key={item.label} className={styles.row}>
          <span className={styles.label}>{item.label}</span>
          <span className={styles.track}>
            <span className={styles.fill} style={{ width: `${(item.value / max) * 100}%` }} />
          </span>
        </div>
      ))}
    </div>
  );
}
