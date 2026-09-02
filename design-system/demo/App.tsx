import { useState } from "react";
import { RightSidebar, Sidebar } from "../src";
import { Topbar } from "../src";
import styles from "./App.module.css";
import { DashboardPage } from "./DashboardPage";
import { AdminPage } from "./AdminPage";

type PageKey = "overview" | "members";

export default function App() {
  const [page, setPage] = useState<PageKey>("overview");

  const sidebarSections = [
    {
      key: "dashboards",
      label: "Dashboards",
      items: [
        { key: "overview", label: "Overview", active: page === "overview", onClick: () => setPage("overview") },
        { key: "ecommerce", label: "eCommerce" },
        { key: "projects", label: "Projects" },
      ],
    },
    {
      key: "pages",
      label: "Pages",
      items: [
        { key: "members", label: "회원 관리", active: page === "members", onClick: () => setPage("members") },
        { key: "account", label: "Account" },
        { key: "corporate", label: "Corporate" },
      ],
    },
  ];

  return (
    <div className={styles.layout}>
      <Sidebar sections={sidebarSections} />
      <div className={styles.main}>
        <Topbar
          breadcrumb={["Dashboards", page === "overview" ? "Default" : "회원 관리"]}
          searchProps={{ "aria-label": "검색" }}
          userName="관리자"
          userRole="코앤코시스템"
        />
        <div className={styles.content}>
          {page === "overview" ? <DashboardPage /> : <AdminPage />}
        </div>
      </div>
      <RightSidebar
        notifications={[
          { key: "n1", message: "버그를 수정했습니다.", time: "방금 전", tone: "indigo" },
          { key: "n2", message: "신규 회원이 가입했습니다.", time: "59분 전", tone: "brand" },
          { key: "n3", message: "Andi Lane 님이 구독했습니다.", time: "오늘, 11:59 AM", tone: "indigo" },
        ]}
        activities={[
          { key: "a1", name: "관리자", message: "스타일을 변경했습니다.", time: "방금 전" },
          { key: "a2", name: "김민준", message: "새 버전을 배포했습니다.", time: "59분 전" },
          { key: "a3", name: "이서연", message: "버그를 제보했습니다.", time: "12시간 전" },
        ]}
        contacts={[
          { key: "c1", name: "박지호" },
          { key: "c2", name: "최수아" },
          { key: "c3", name: "이서연" },
          { key: "c4", name: "김민준" },
        ]}
      />
    </div>
  );
}
