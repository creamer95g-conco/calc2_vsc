import { HTMLAttributes } from "react";
import styles from "./Tag.module.css";

export interface TagProps extends HTMLAttributes<HTMLSpanElement> {
  onRemove?: () => void;
}

export function Tag({ children, onRemove, className, ...props }: TagProps) {
  const classes = [styles.tag, className].filter(Boolean).join(" ");
  return (
    <span className={classes} {...props}>
      {children}
      {onRemove && (
        <button
          type="button"
          className={styles.removeButton}
          onClick={onRemove}
          aria-label="remove"
        >
          ×
        </button>
      )}
    </span>
  );
}
