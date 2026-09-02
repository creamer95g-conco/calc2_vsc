import {
  Avatar,
  BarList,
  Badge,
  Button,
  Card,
  DonutChart,
  LineChart,
  RightSidebar,
  Sidebar,
  StackedBarChart,
  StatCard,
  Table,
  Tag,
  Topbar,
  colors,
} from "../src";
import styles from "./App.module.css";

const sidebarSections = [
  {
    key: "dashboards",
    label: "Dashboards",
    items: [
      { key: "overview", label: "Overview", active: true },
      { key: "ecommerce", label: "eCommerce" },
      { key: "projects", label: "Projects" },
    ],
  },
  {
    key: "pages",
    label: "Pages",
    items: [
      { key: "profile", label: "User Profile" },
      { key: "account", label: "Account" },
      { key: "corporate", label: "Corporate" },
    ],
  },
];

interface OrderRow {
  id: string;
  customer: string;
  amount: string;
  status: "완료" | "처리중" | "취소";
}

const orders: OrderRow[] = [
  { id: "#CCS-1042", customer: "김민준", amount: "₩128,000", status: "완료" },
  { id: "#CCS-1041", customer: "이서연", amount: "₩64,500", status: "처리중" },
  { id: "#CCS-1040", customer: "박지호", amount: "₩212,000", status: "완료" },
  { id: "#CCS-1039", customer: "최수아", amount: "₩38,000", status: "취소" },
];

function StatusBadge({ status }: { status: OrderRow["status"] }) {
  const tone = status === "완료" ? "success" : status === "취소" ? "danger" : "warning";
  return <Badge tone={tone}>{status}</Badge>;
}

export default function App() {
  return (
    <div className={styles.layout}>
      <Sidebar sections={sidebarSections} />
      <div className={styles.main}>
        <Topbar
          breadcrumb={["Dashboards", "Default"]}
          searchProps={{ "aria-label": "검색" }}
          userName="관리자"
          userRole="코앤코시스템"
        />
        <div className={styles.content}>
          <div>
            <h1 className={styles.pageTitle}>대시보드</h1>
            <p className={styles.pageSubtitle}>코앤코시스템 업무 현황을 한눈에 확인하세요.</p>
          </div>

          <div className={styles.statGrid}>
            <StatCard label="이번 달 매출" value="₩42.3M" tone="brand" deltaLabel="12.4%" trend="up" />
            <StatCard label="신규 주문" value="1,284" tone="indigo" deltaLabel="4.1%" trend="up" />
            <StatCard label="신규 고객" value="326" tone="mint" deltaLabel="2.3%" trend="down" />
            <StatCard label="처리중 건" value="58" tone="purple" deltaLabel="8.7%" trend="down" />
          </div>

          <LineChart
            tabs={["Total Users", "Total Projects", "Operating Status"]}
            activeTab="Total Users"
            categories={["1월", "2월", "3월", "4월", "5월", "6월", "7월"]}
            yLabels={["30K", "20K", "10K", "0"]}
            series={[
              { name: "이번 년도", color: colors.primary[600], fill: true, data: [12, 11, 8, 13, 25, 28, 22] },
              { name: "작년", color: colors.pastel.blue, dashed: true, data: [6, 13, 12, 21, 8, 7, 23] },
            ]}
          />

          <div className={styles.chartGrid}>
            <BarList
              title="유입 채널"
              items={[
                { label: "Google", value: 62 },
                { label: "YouTube", value: 48 },
                { label: "Instagram", value: 35 },
                { label: "Pinterest", value: 71 },
                { label: "Facebook", value: 22 },
                { label: "Twitter", value: 29 },
              ]}
            />
            <DonutChart
              title="지역별 접속 비중"
              data={[
                { label: "서울", value: 52.1, color: colors.blackAlpha[100] },
                { label: "경기", value: 22.8, color: colors.pastel.blue },
                { label: "부산", value: 13.9, color: colors.pastel.cyan },
                { label: "기타", value: 11.2, color: colors.pastel.green },
              ]}
            />
          </div>

          <StackedBarChart
            title="마케팅 & SEO"
            categories={["1월", "2월", "3월", "4월", "5월", "6월", "7월", "8월", "9월", "10월", "11월", "12월"]}
            yLabels={["30K", "20K", "10K", "0"]}
            series={[
              { name: "인디고", color: colors.pastel.indigo, data: [2, 5, 3, 6, 1, 4, 2, 5, 3, 6, 1, 4] },
              { name: "민트", color: colors.pastel.mint, data: [3, 4, 2, 5, 3, 6, 1, 4, 2, 5, 3, 6] },
              { name: "브랜드", color: colors.primary[600], data: [4, 3, 6, 1, 4, 2, 5, 3, 6, 1, 4, 2] },
              { name: "블루", color: colors.pastel.blue, data: [5, 2, 4, 3, 6, 1, 4, 2, 5, 3, 6, 1] },
            ]}
          />

          <Card title="최근 주문" subtitle="최근 4건의 주문 내역입니다.">
            <Table<OrderRow>
              rowKey={(row) => row.id}
              columns={[
                { key: "id", header: "주문번호", render: (row) => row.id },
                { key: "customer", header: "고객명", render: (row) => row.customer },
                { key: "amount", header: "금액", render: (row) => row.amount },
                {
                  key: "status",
                  header: "상태",
                  render: (row) => <StatusBadge status={row.status} />,
                },
              ]}
              data={orders}
            />
          </Card>

          <div className={styles.section}>
            <h2 className={styles.pageTitle} style={{ fontSize: "18px" }}>
              컴포넌트 쇼케이스
            </h2>
            <div className={styles.row}>
              <Button variant="primary">기본 버튼</Button>
              <Button variant="secondary">보조 버튼</Button>
              <Button variant="outline">아웃라인</Button>
              <Button variant="ghost">고스트</Button>
              <Button variant="danger">삭제</Button>
            </div>
            <div className={styles.row}>
              <Tag>필터: 완료</Tag>
              <Tag onRemove={() => {}}>필터: 처리중</Tag>
              <Avatar name="관리자" />
              <Avatar name="김민준" size="lg" />
            </div>
          </div>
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
