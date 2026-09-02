import { TextareaHTMLAttributes, forwardRef, useId } from "react";
import styles from "./Textarea.module.css";

export interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  errorText?: string;
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ label, errorText, className, id, ...props }, ref) => {
    const autoId = useId();
    const textareaId = id ?? autoId;
    const textareaClasses = [styles.textarea, errorText && styles.error, className]
      .filter(Boolean)
      .join(" ");

    return (
      <div className={styles.wrapper}>
        {label && (
          <label className={styles.label} htmlFor={textareaId}>
            {label}
          </label>
        )}
        <textarea ref={ref} id={textareaId} className={textareaClasses} {...props} />
        {errorText && <span className={styles.errorText}>{errorText}</span>}
      </div>
    );
  }
);

Textarea.displayName = "Textarea";
