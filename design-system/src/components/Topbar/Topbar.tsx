import { InputHTMLAttributes, ReactNode } from "react";
import styles from "./Topbar.module.css";
import { Avatar } from "../Avatar";

export interface TopbarProps {
  breadcrumb?: ReactNode[];
  searchProps?: InputHTMLAttributes<HTMLInputElement>;
  actions?: ReactNode;
  userName?: string;
  userRole?: string;
  userAvatarSrc?: string;
}

export function Topbar({
  breadcrumb,
  searchProps,
  actions,
  userName,
  userRole,
  userAvatarSrc,
}: TopbarProps) {
  return (
    <header className={styles.topbar}>
      {breadcrumb && (
        <div className={styles.breadcrumb}>
          {breadcrumb.map((crumb, i) => (
            <span
              key={i}
              className={i === breadcrumb.length - 1 ? styles.breadcrumbCurrent : undefined}
            >
              {crumb}
              {i < breadcrumb.length - 1 && " / "}
            </span>
          ))}
        </div>
      )}
      <div className={styles.right}>
        {searchProps && (
          <label className={styles.searchWrapper}>
            <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <circle cx="7" cy="7" r="5" stroke="currentColor" strokeWidth="1.4" />
              <path d="M11 11L14 14" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
            </svg>
            <input placeholder="Search" {...searchProps} />
          </label>
        )}
        {actions && <div className={styles.iconGroup}>{actions}</div>}
        {userName && (
          <div className={styles.userInfo}>
            <Avatar src={userAvatarSrc} name={userName} size="sm" />
            <div>
              <div className={styles.userName}>{userName}</div>
              {userRole && <div className={styles.userRole}>{userRole}</div>}
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
