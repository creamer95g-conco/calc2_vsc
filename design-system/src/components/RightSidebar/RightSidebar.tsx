import { ReactNode } from "react";
import styles from "./RightSidebar.module.css";
import { Avatar } from "../Avatar";
import { colors } from "../../tokens";

export interface NotificationItem {
  key: string;
  icon?: ReactNode;
  message: string;
  time: string;
  tone?: "brand" | "indigo";
}

export interface ActivityItem {
  key: string;
  name: string;
  message: string;
  time: string;
}

export interface ContactItem {
  key: string;
  name: string;
}

export interface RightSidebarProps {
  notifications?: NotificationItem[];
  activities?: ActivityItem[];
  contacts?: ContactItem[];
}

export function RightSidebar({ notifications, activities, contacts }: RightSidebarProps) {
  return (
    <aside className={styles.sidebar}>
      {notifications && notifications.length > 0 && (
        <div className={styles.section}>
          <div className={styles.sectionTitle}>Notifications</div>
          {notifications.map((n) => (
            <div key={n.key} className={styles.row}>
              <span
                className={styles.icon}
                style={{ background: n.tone === "indigo" ? colors.pastel.indigo : colors.pastel.brand }}
              >
                {n.icon ?? "●"}
              </span>
              <div className={styles.text}>
                <span className={styles.primary}>{n.message}</span>
                <span className={styles.secondary}>{n.time}</span>
              </div>
            </div>
          ))}
        </div>
      )}

      {activities && activities.length > 0 && (
        <div className={styles.section}>
          <div className={styles.sectionTitle}>Activities</div>
          {activities.map((a) => (
            <div key={a.key} className={styles.row}>
              <Avatar name={a.name} size="sm" />
              <div className={styles.text}>
                <span className={styles.primary}>{a.message}</span>
                <span className={styles.secondary}>{a.time}</span>
              </div>
            </div>
          ))}
        </div>
      )}

      {contacts && contacts.length > 0 && (
        <div className={styles.section}>
          <div className={styles.sectionTitle}>Contacts</div>
          {contacts.map((c) => (
            <div key={c.key} className={styles.contactRow}>
              <Avatar name={c.name} size="sm" />
              <span className={styles.contactName}>{c.name}</span>
            </div>
          ))}
        </div>
      )}
    </aside>
  );
}
