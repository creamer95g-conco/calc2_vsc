import { useMemo, useState } from "react";
import {
  Badge,
  Button,
  Card,
  Checkbox,
  Dialog,
  Icon,
  Pagination,
  Radio,
  Select,
  SortState,
  Switch,
  Table,
  Tabs,
  Textarea,
  useToast,
} from "../src";
import styles from "./App.module.css";

interface Member {
  id: string;
  name: string;
  email: string;
  role: "관리자" | "일반";
  status: "활성" | "비활성";
  joinedAt: string;
}

const members: Member[] = [
  { id: "u1", name: "김민준", email: "minjun.kim@coanko.com", role: "관리자", status: "활성", joinedAt: "2024-01-08" },
  { id: "u2", name: "이서연", email: "seoyeon.lee@coanko.com", role: "일반", status: "활성", joinedAt: "2024-03-22" },
  { id: "u3", name: "박지호", email: "jiho.park@coanko.com", role: "일반", status: "비활성", joinedAt: "2023-11-02" },
  { id: "u4", name: "최수아", email: "sua.choi@coanko.com", role: "일반", status: "활성", joinedAt: "2024-05-14" },
  { id: "u5", name: "정하윤", email: "hayoon.jung@coanko.com", role: "관리자", status: "활성", joinedAt: "2023-08-30" },
  { id: "u6", name: "오태양", email: "taeyang.oh@coanko.com", role: "일반", status: "비활성", joinedAt: "2024-02-18" },
  { id: "u7", name: "강나윤", email: "nayoon.kang@coanko.com", role: "일반", status: "활성", joinedAt: "2024-06-01" },
  { id: "u8", name: "윤도현", email: "dohyun.yoon@coanko.com", role: "일반", status: "활성", joinedAt: "2023-12-25" },
];

const PAGE_SIZE = 5;

function StatusBadge({ status }: { status: Member["status"] }) {
  return <Badge tone={status === "활성" ? "success" : "neutral"}>{status}</Badge>;
}

export function AdminPage() {
  const { toast } = useToast();
  const [activeTab, setActiveTab] = useState("all");
  const [roleFilter, setRoleFilter] = useState("");
  const [sort, setSort] = useState<SortState | undefined>({ key: "joinedAt", direction: "desc" });
  const [selectedKeys, setSelectedKeys] = useState<string[]>([]);
  const [page, setPage] = useState(1);
  const [editing, setEditing] = useState<Member | null>(null);
  const [notifyOnChange, setNotifyOnChange] = useState(true);
  const [accessLevel, setAccessLevel] = useState<"admin" | "member">("member");
  const [agreed, setAgreed] = useState(false);

  const filtered = useMemo(() => {
    let rows = members;
    if (activeTab !== "all") {
      rows = rows.filter((m) => (activeTab === "active" ? m.status === "활성" : m.status === "비활성"));
    }
    if (roleFilter) {
      rows = rows.filter((m) => m.role === roleFilter);
    }
    if (sort) {
      rows = [...rows].sort((a, b) => {
        const dir = sort.direction === "asc" ? 1 : -1;
        return a[sort.key as keyof Member] > b[sort.key as keyof Member] ? dir : -dir;
      });
    }
    return rows;
  }, [activeTab, roleFilter, sort]);

  const pageCount = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const paged = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const openEdit = (member: Member) => {
    setAccessLevel(member.role === "관리자" ? "admin" : "member");
    setEditing(member);
  };

  const handleSave = () => {
    setEditing(null);
    toast(`${editing?.name}님의 정보를 저장했습니다.`, { tone: "success" });
  };

  const handleInvite = () => {
    if (selectedKeys.length === 0) {
      toast("먼저 회원을 선택해주세요.", { tone: "danger" });
      return;
    }
    toast(`${selectedKeys.length}명에게 안내 메일을 보냈습니다.`, { tone: "success" });
    setSelectedKeys([]);
  };

  return (
    <>
      <div>
        <h1 className={styles.pageTitle}>회원 관리</h1>
        <p className={styles.pageSubtitle}>코앤코시스템 내부 업무용 회원 관리 화면입니다.</p>
      </div>

      <Tabs
        items={[
          { key: "all", label: "전체" },
          { key: "active", label: "활성" },
          { key: "inactive", label: "비활성" },
        ]}
        activeKey={activeTab}
        onChange={(key) => {
          setActiveTab(key);
          setPage(1);
        }}
      />

      <Card>
        <div className={styles.filterRow}>
          <Select
            label="역할"
            placeholder="전체 역할"
            value={roleFilter}
            onChange={(e) => {
              setRoleFilter(e.target.value);
              setPage(1);
            }}
            options={[
              { label: "관리자", value: "관리자" },
              { label: "일반", value: "일반" },
            ]}
          />
          <Switch
            label="변경 사항 알림 받기"
            checked={notifyOnChange}
            onChange={(e) => setNotifyOnChange(e.target.checked)}
          />
          <Button variant="secondary" onClick={handleInvite} style={{ marginLeft: "auto" }}>
            <Icon name="mail" size={16} /> 선택 회원에게 메일 보내기
          </Button>
        </div>
      </Card>

      <Card title="회원 목록" subtitle={`총 ${filtered.length}명`}>
        <Table<Member>
          rowKey={(row) => row.id}
          selectable
          selectedKeys={selectedKeys}
          onSelectionChange={setSelectedKeys}
          sort={sort}
          onSortChange={setSort}
          columns={[
            { key: "name", header: "이름", sortable: true, render: (row) => row.name },
            { key: "email", header: "이메일", render: (row) => row.email },
            { key: "role", header: "역할", render: (row) => row.role },
            { key: "status", header: "상태", render: (row) => <StatusBadge status={row.status} /> },
            { key: "joinedAt", header: "가입일", sortable: true, render: (row) => row.joinedAt },
            {
              key: "actions",
              header: "",
              render: (row) => (
                <Button variant="ghost" size="sm" onClick={() => openEdit(row)}>
                  수정
                </Button>
              ),
            },
          ]}
          data={paged}
        />
        <div className={styles.paginationRow}>
          <Pagination
            page={page}
            pageCount={pageCount}
            onPageChange={setPage}
            totalLabel={`${(page - 1) * PAGE_SIZE + 1}-${Math.min(page * PAGE_SIZE, filtered.length)} / ${filtered.length}`}
          />
        </div>
      </Card>

      <Dialog
        open={!!editing}
        onClose={() => setEditing(null)}
        title={`${editing?.name} 정보 수정`}
        footer={
          <>
            <Button variant="outline" onClick={() => setEditing(null)}>
              취소
            </Button>
            <Button variant="primary" onClick={handleSave}>
              저장
            </Button>
          </>
        }
      >
        <div className={styles.dialogBody}>
          <div>
            <p className={styles.fieldLabel}>권한</p>
            <div className={styles.row}>
              <Radio
                name="access"
                label="관리자"
                checked={accessLevel === "admin"}
                onChange={() => setAccessLevel("admin")}
              />
              <Radio
                name="access"
                label="일반"
                checked={accessLevel === "member"}
                onChange={() => setAccessLevel("member")}
              />
            </div>
          </div>
          <Textarea label="메모" placeholder="이 회원에 대한 메모를 남겨주세요." rows={3} />
          <Checkbox
            label="변경 내용을 이메일로 안내"
            checked={agreed}
            onChange={(e) => setAgreed(e.target.checked)}
          />
        </div>
      </Dialog>
    </>
  );
}
