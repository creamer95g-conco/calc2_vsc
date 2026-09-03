import { useState } from "react";
import { Button, Icon, LoginPage, LoginValues, RightSidebar, Sidebar, Topbar, useToast } from "../src";
import styles from "./App.module.css";
import { DashboardPage } from "./DashboardPage";
import { AdminPage } from "./AdminPage";
import { AiPage } from "./AiPage";

type PageKey = "overview" | "members" | "ai";

export default function App() {
  const { toast } = useToast();
  const [loggedIn, setLoggedIn] = useState(false);
  const [loginError, setLoginError] = useState<string | undefined>();
  const [page, setPage] = useState<PageKey>("overview");

  const handleLogin = (values: LoginValues) => {
    if (!values.password || values.password.length < 4) {
      setLoginError("비밀번호는 4자 이상 입력해주세요.");
      return;
    }
    setLoginError(undefined);
    setLoggedIn(true);
    toast(`${values.email} 님, 환영합니다.`, { tone: "success" });
  };

  const handleLogout = () => {
    setLoggedIn(false);
    setPage("overview");
    toast("로그아웃되었습니다.");
  };

  if (!loggedIn) {
    return (
      <LoginPage
        errorText={loginError}
        onSubmit={handleLogin}
        onForgotPassword={() => toast("관리자에게 비밀번호 재설정을 요청해주세요.")}
        footer={<span>계정 문의는 사내 IT팀으로 연락해주세요.</span>}
      />
    );
  }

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
        { key: "ai", label: "AI 어시스턴트", active: page === "ai", onClick: () => setPage("ai") },
        { key: "account", label: "Account" },
        { key: "corporate", label: "Corporate" },
      ],
    },
  ];

  const breadcrumbLabel = page === "overview" ? "Default" : page === "members" ? "회원 관리" : "AI 어시스턴트";

  return (
    <div className={styles.layout}>
      <Sidebar sections={sidebarSections} />
      <div className={styles.main}>
        <Topbar
          breadcrumb={["Dashboards", breadcrumbLabel]}
          searchProps={{ "aria-label": "검색" }}
          userName="관리자"
          userRole="코앤코시스템"
          actions={
            <Button variant="ghost" size="sm" onClick={handleLogout} aria-label="로그아웃">
              <Icon name="logout" size={16} />
            </Button>
          }
        />
        <div className={styles.content}>
          {page === "overview" && <DashboardPage />}
          {page === "members" && <AdminPage />}
          {page === "ai" && <AiPage />}
        </div>
      </div>
      {page !== "ai" && (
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
      )}
    </div>
  );
}
