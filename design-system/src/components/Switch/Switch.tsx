import { InputHTMLAttributes, forwardRef } from "react";
import styles from "./Switch.module.css";

export interface SwitchProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "type"> {
  label?: string;
}

export const Switch = forwardRef<HTMLInputElement, SwitchProps>(
  ({ label, disabled, className, ...props }, ref) => {
    return (
      <label
        className={[styles.wrapper, className].filter(Boolean).join(" ")}
        data-disabled={disabled}
      >
        <input ref={ref} type="checkbox" className={styles.input} disabled={disabled} {...props} />
        <span className={styles.track}>
          <span className={styles.thumb} />
        </span>
        {label}
      </label>
    );
  }
);

Switch.displayName = "Switch";
