import { HTMLAttributes } from "react";
import styles from "./Avatar.module.css";

export type AvatarSize = "sm" | "md" | "lg";

export interface AvatarProps extends HTMLAttributes<HTMLSpanElement> {
  src?: string;
  name?: string;
  size?: AvatarSize;
}

function initials(name: string) {
  return name.trim().slice(0, 2).toUpperCase();
}

export function Avatar({ src, name = "", size = "md", className, ...props }: AvatarProps) {
  const classes = [styles.avatar, styles[size], className].filter(Boolean).join(" ");
  return (
    <span className={classes} {...props}>
      {src ? <img className={styles.image} src={src} alt={name} /> : initials(name)}
    </span>
  );
}
