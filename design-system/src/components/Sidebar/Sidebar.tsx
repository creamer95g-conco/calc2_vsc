import { ReactNode } from "react";
import styles from "./Sidebar.module.css";
import logo from "../../assets/coanko-logo.png";

export interface SidebarNavItem {
  key: string;
  label: string;
  icon?: ReactNode;
  active?: boolean;
  onClick?: () => void;
}

export interface SidebarSection {
  key: string;
  label?: string;
  items: SidebarNavItem[];
}

export interface SidebarProps {
  sections: SidebarSection[];
  brandName?: string;
}

function NavList({ items }: { items: SidebarNavItem[] }) {
  return (
    <div className={styles.nav}>
      {items.map((item) => (
        <button
          key={item.key}
          type="button"
          className={[styles.navItem, item.active && styles.navItemActive]
            .filter(Boolean)
            .join(" ")}
          onClick={item.onClick}
        >
          {item.icon && <span className={styles.icon}>{item.icon}</span>}
          {item.label}
        </button>
      ))}
    </div>
  );
}

export function Sidebar({ sections, brandName = "코앤코시스템" }: SidebarProps) {
  return (
    <aside className={styles.sidebar}>
      <div className={styles.brand}>
        <img className={styles.brandLogo} src={logo} alt={brandName} />
        <span className={styles.brandName}>{brandName}</span>
      </div>

      {sections.map((section) => (
        <div key={section.key} className={styles.section}>
          {section.label && <div className={styles.sectionLabel}>{section.label}</div>}
          <NavList items={section.items} />
        </div>
      ))}

      <div className={styles.footer}>
        <img className={styles.footerLogo} src={logo} alt={brandName} />
      </div>
    </aside>
  );
}
