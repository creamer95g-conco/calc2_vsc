import { InputHTMLAttributes, forwardRef, useId } from "react";
import styles from "./Input.module.css";

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  errorText?: string;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, errorText, className, id, ...props }, ref) => {
    const autoId = useId();
    const inputId = id ?? autoId;
    const inputClasses = [styles.input, errorText && styles.error, className]
      .filter(Boolean)
      .join(" ");

    return (
      <div className={styles.wrapper}>
        {label && (
          <label className={styles.label} htmlFor={inputId}>
            {label}
          </label>
        )}
        <input ref={ref} id={inputId} className={inputClasses} {...props} />
        {errorText && <span className={styles.errorText}>{errorText}</span>}
      </div>
    );
  }
);

Input.displayName = "Input";
