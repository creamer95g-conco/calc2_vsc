import { InputHTMLAttributes, MutableRefObject, forwardRef, useEffect, useRef } from "react";
import styles from "./Checkbox.module.css";
import { Icon } from "../Icon";

export interface CheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "type"> {
  label?: string;
  indeterminate?: boolean;
}

export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(
  ({ label, indeterminate = false, disabled, className, ...props }, forwardedRef) => {
    const innerRef = useRef<HTMLInputElement>(null) as MutableRefObject<HTMLInputElement | null>;

    useEffect(() => {
      if (innerRef.current) innerRef.current.indeterminate = indeterminate;
    }, [indeterminate]);

    return (
      <label
        className={[styles.wrapper, className].filter(Boolean).join(" ")}
        data-disabled={disabled}
      >
        <input
          ref={(node) => {
            innerRef.current = node;
            if (typeof forwardedRef === "function") forwardedRef(node);
            else if (forwardedRef)
              (forwardedRef as MutableRefObject<HTMLInputElement | null>).current = node;
          }}
          type="checkbox"
          className={styles.input}
          disabled={disabled}
          {...props}
        />
        <span className={styles.box}>
          {(props.checked || indeterminate) && (
            <Icon name={indeterminate ? "remove" : "check"} size={14} weight={700} color="currentColor" />
          )}
        </span>
        {label}
      </label>
    );
  }
);

Checkbox.displayName = "Checkbox";
