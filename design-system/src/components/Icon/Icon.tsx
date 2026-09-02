import { CSSProperties, HTMLAttributes } from "react";
import styles from "./Icon.module.css";

export interface IconProps extends Omit<HTMLAttributes<HTMLSpanElement>, "children"> {
  /** Material Symbols 아이콘 이름, 예: "close", "search", "check" (https://fonts.google.com/icons) */
  name: string;
  size?: number;
  weight?: 100 | 200 | 300 | 400 | 500 | 600 | 700;
  fill?: boolean;
  grade?: number;
  color?: string;
}

export function Icon({
  name,
  size = 20,
  weight = 400,
  fill = false,
  grade = 0,
  color,
  className,
  style,
  ...props
}: IconProps) {
  const mergedStyle: CSSProperties = {
    fontSize: size,
    width: size,
    height: size,
    color,
    fontVariationSettings: `'FILL' ${fill ? 1 : 0}, 'wght' ${weight}, 'GRAD' ${grade}, 'opsz' ${size}`,
    ...style,
  };

  return (
    <span
      aria-hidden="true"
      className={[styles.icon, className].filter(Boolean).join(" ")}
      style={mergedStyle}
      {...props}
    >
      {name}
    </span>
  );
}
