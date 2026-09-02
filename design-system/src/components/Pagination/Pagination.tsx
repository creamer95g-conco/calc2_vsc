import styles from "./Pagination.module.css";
import { Icon } from "../Icon";

export interface PaginationProps {
  page: number;
  pageCount: number;
  onPageChange: (page: number) => void;
  totalLabel?: string;
}

function getPageNumbers(page: number, pageCount: number): (number | "...")[] {
  const pages: (number | "...")[] = [];
  const window = 1;
  for (let i = 1; i <= pageCount; i++) {
    if (i === 1 || i === pageCount || Math.abs(i - page) <= window) {
      pages.push(i);
    } else if (pages[pages.length - 1] !== "...") {
      pages.push("...");
    }
  }
  return pages;
}

export function Pagination({ page, pageCount, onPageChange, totalLabel }: PaginationProps) {
  return (
    <div className={styles.wrapper}>
      {totalLabel && <span className={styles.summary}>{totalLabel}</span>}
      <div className={styles.controls}>
        <button
          type="button"
          className={styles.button}
          disabled={page <= 1}
          onClick={() => onPageChange(page - 1)}
          aria-label="이전 페이지"
        >
          <Icon name="chevron_left" size={18} />
        </button>
        {getPageNumbers(page, pageCount).map((p, i) =>
          p === "..." ? (
            <span key={`ellipsis-${i}`} className={styles.button} aria-hidden="true">
              …
            </span>
          ) : (
            <button
              key={p}
              type="button"
              className={[styles.button, p === page && styles.buttonActive].filter(Boolean).join(" ")}
              onClick={() => onPageChange(p)}
              aria-current={p === page ? "page" : undefined}
            >
              {p}
            </button>
          )
        )}
        <button
          type="button"
          className={styles.button}
          disabled={page >= pageCount}
          onClick={() => onPageChange(page + 1)}
          aria-label="다음 페이지"
        >
          <Icon name="chevron_right" size={18} />
        </button>
      </div>
    </div>
  );
}
