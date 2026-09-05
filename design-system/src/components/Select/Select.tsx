import { SelectHTMLAttributes, forwardRef, useId } from "react";
import styles from "./Select.module.css";
import { Icon } from "../Icon";

export interface SelectOption {
  label: string;
  value: string;
}

export interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  options: SelectOption[];
  placeholder?: string;
}

export const Select = forwardRef<HTMLSelectElement, SelectProps>(
  ({ label, options, placeholder, className, id, ...props }, ref) => {
    const autoId = useId();
    const selectId = id ?? autoId;

    return (
      <div className={styles.wrapper}>
        {label && (
          <label className={styles.label} htmlFor={selectId}>
            {label}
          </label>
        )}
        <div className={styles.control}>
          <select
            ref={ref}
            id={selectId}
            className={[styles.select, className].filter(Boolean).join(" ")}
            defaultValue={props.value === undefined && placeholder ? "" : undefined}
            {...props}
          >
            {placeholder && (
              <option value="" disabled>
                {placeholder}
              </option>
            )}
            {options.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
          <Icon name="expand_more" size={18} className={styles.chevron} />
        </div>
      </div>
    );
  }
);

Select.displayName = "Select";
