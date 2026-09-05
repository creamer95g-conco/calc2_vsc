import { InputHTMLAttributes, forwardRef } from "react";
import styles from "./Radio.module.css";

export interface RadioProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "type"> {
  label?: string;
}

export const Radio = forwardRef<HTMLInputElement, RadioProps>(
  ({ label, disabled, className, ...props }, ref) => {
    return (
      <label
        className={[styles.wrapper, className].filter(Boolean).join(" ")}
        data-disabled={disabled}
      >
        <input ref={ref} type="radio" className={styles.input} disabled={disabled} {...props} />
        <span className={styles.dot} />
        {label}
      </label>
    );
  }
);

Radio.displayName = "Radio";
