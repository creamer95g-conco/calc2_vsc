# O2U AI 어시스턴트 설계안

> 로컬 LLM + PostgreSQL 기반, "탐지까지 LLM에 맡기고 사람이 검증"하는 방식의
> 백엔드 AI 어시스턴트 아키텍처. 프로세스 개선 제안 → 담당자 승인 → 실행,
> 그리고 회사 시스템 전체에 대한 문의 응답까지 하나의 어시스턴트가 담당합니다.

---

## 1. 목표와 전제

- **탐지(Detection)**: 무엇을 개선할지 찾아내는 것도 규칙이 아니라 LLM이 수행.
  대신 반드시 근거(evidence)를 남기고, 사람이 승인하기 전에는 어떤 실행도
  일어나지 않는다.
- **실행 승인(Approval)**: 담당자가 "이 일을 하세요"라는 알림을 받고,
  승인/반려/수정 후 승인 중 하나로 응답한다. 승인 전까지 시스템 상태는 바뀌지 않는다.
- **문의 응답(Q&A)**: 같은 어시스턴트가 회사 시스템 전반에 대한 질문에도
  답한다 (이미 만든 `AiPromptPage`가 이 창구).
- **전제**: 로컬 LLM은 프런티어 모델보다 추론력이 약하다 → 아키텍처 자체가
  "약한 모델이 틀려도 사고가 나지 않는" 구조여야 한다. 안전장치는 프롬프트가
  아니라 시스템 설계(근거 강제, 사람 승인 게이트, 감사 로그)로 건다.

---

## 2. 전체 구조

```
                         ┌─────────────────────────┐
                         │   회사 시스템들 (ERP,     │
                         │   업무 시스템, 문서 등)   │
                         └───────────┬─────────────┘
                                     │ 커넥터/ETL (읽기 전용)
                                     ▼
                         ┌─────────────────────────┐
                         │   PostgreSQL             │
                         │  - 원본 동기화 테이블      │
                         │  - insights (탐지 결과)   │
                         │  - actions (승인된 작업)  │
                         │  - audit_log             │
                         │  - embeddings (RAG용)     │
                         └───────────┬─────────────┘
                    ┌────────────────┼────────────────────┐
                    ▼                ▼                    ▼
          ┌──────────────┐  ┌────────────────┐   ┌────────────────┐
          │ 탐지 에이전트  │  │  Q&A 에이전트    │   │ 액션 실행기      │
          │ (스케줄/이벤트)│  │  (RAG, 상시)     │   │ (승인된 것만 실행)│
          └──────┬───────┘  └────────┬───────┘   └────────┬───────┘
                 │                   │                     │
                 ▼                   ▼                     ▼
          insights 테이블      AiPromptPage 응답      회사 시스템에 반영
          (status=pending)                          (또는 담당자 수동 처리)
                 │
                 ▼
          ┌──────────────────────────┐
          │  사람 검증 큐 (내부 웹앱)   │
          │  Table + Dialog + Toast   │
          │  승인 / 수정승인 / 반려     │
          └──────────────────────────┘
```

로컬 LLM 서빙은 하나로 통일하되, 역할별로 모델 크기를 다르게 라우팅하는 걸
추천합니다 (아래 7절).

---

## 3. 데이터 모델 (PostgreSQL)

```sql
-- 탐지된 프로세스 개선 후보
CREATE TABLE insights (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title           TEXT NOT NULL,
  description     TEXT NOT NULL,          -- LLM이 사람에게 설명하는 문장
  category        TEXT,                   -- 예: '병목', '중복업무', '지연', '이상치'
  confidence      NUMERIC(3,2),           -- 0.00 ~ 1.00, LLM 자체 산정
  evidence        JSONB NOT NULL,         -- 아래 4절 "근거 스펙" 참고
  suggested_action TEXT,                  -- LLM이 제안하는 조치
  suggested_owner_role TEXT,              -- 어느 역할(담당자)에게 배정할지
  status          TEXT NOT NULL DEFAULT 'pending_review',
                  -- pending_review / approved / edited_approved / rejected / expired
  created_at      TIMESTAMPTZ NOT NULL DEFAULT now(),
  reviewed_by     TEXT,
  reviewed_at     TIMESTAMPTZ,
  review_note     TEXT
);

-- 승인된 인사이트가 실제 업무 지시로 변환된 것
CREATE TABLE actions (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  insight_id      UUID REFERENCES insights(id),
  assignee        TEXT NOT NULL,
  task_description TEXT NOT NULL,
  due_date        DATE,
  status          TEXT NOT NULL DEFAULT 'todo', -- todo / in_progress / done / declined
  created_at      TIMESTAMPTZ NOT NULL DEFAULT now(),
  completed_at    TIMESTAMPTZ
);

-- LLM의 모든 판단(탐지/응답)에 대한 감사 로그 — 근거 없이는 아무것도 못 하게
CREATE TABLE audit_log (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  agent           TEXT NOT NULL,           -- 'detector' / 'qa' / 'executor'
  input_summary   TEXT,
  queries_run     JSONB,                   -- 실제 실행한 SQL 목록
  output          TEXT,
  model_used      TEXT,
  created_at      TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Q&A용 RAG 임베딩 (pgvector)
CREATE TABLE doc_embeddings (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  source_table    TEXT,
  source_id       TEXT,
  content         TEXT,
  embedding       VECTOR(1024),
  updated_at      TIMESTAMPTZ NOT NULL DEFAULT now()
);
```

`insights.status`의 `edited_approved`는 "담당자가 문구/배정자를 고쳐서 승인"한
경우를 별도로 남겨서, 나중에 "LLM이 초안은 맞았지만 디테일을 자주 틀린다"
같은 패턴을 분석할 수 있게 합니다.

---

## 4. 탐지 에이전트 — "LLM이 근거 없이는 말할 수 없게" 만드는 설계

탐지를 LLM에 맡기는 순간 가장 큰 리스크는 **그럴듯하지만 틀린 상관관계를
자신 있게 말하는 것**입니다. 프롬프트로 "정확하게 해줘"라고 해봐야 소용없고,
아래처럼 **구조로 강제**합니다.

### 4.1 에이전트 루프 (tool-calling)

1. 트리거(4.2) 발생 → 에이전트에게 "최근 N일간 데이터에서 이상/비효율을
   찾아라"는 목표 전달
2. LLM은 자유 텍스트로 답하지 않고, 오직 두 가지 툴만 호출 가능:
   - `run_readonly_sql(query)` — 읽기 전용 커넥션으로만 실행, 스키마는
     화이트리스트된 뷰(view)만 노출 (원본 테이블 직접 접근 금지)
   - `submit_insight(title, description, evidence_query_ids, confidence, ...)`
3. `submit_insight`은 **evidence_query_ids가 비어 있으면 거부**되는 함수로
   구현 — 즉 LLM이 근거로 쓴 SQL 실행 결과를 반드시 함께 제출해야
   insights 테이블에 들어간다.
4. `confidence`가 임계값(예: 0.6) 미만이면 `status='pending_review'`가 아니라
   `status='rejected'`(자동 폐기)로 저장 — 사람이 저품질 후보를 볼 필요 없게
   1차로 걸러낸다.

### 4.2 트리거 방식

- **스케줄**: 매일 새벽 1회, 부서별/프로세스별로 정해진 시각에 실행
- **이벤트**: Postgres `LISTEN/NOTIFY` 또는 CDC로 특정 테이블(예: 처리 지연,
  반려 건수 급증)에 변화가 생기면 즉시 트리거
- 두 방식을 병행하되, 이벤트 트리거는 "긴급도 높음" 태그를 붙여 검증 큐에서
  우선순위를 올린다.

### 4.3 권한

- 탐지 에이전트의 DB 계정은 **읽기 전용**, 게다가 부서별 row-level security로
  자기 권한 밖 데이터는 애초에 보이지 않게 (다른 부서 인사 데이터를 근거로
  쓰는 사고 방지).
- `run_readonly_sql`은 화이트리스트 뷰만 대상으로 하고, 실행 시간·행 수
  제한을 걸어 무거운 쿼리로 DB에 부담 주는 것을 방지.

---

## 5. 사람 검증 워크플로우 (UI)

코앤코 디자인시스템 컴포넌트를 그대로 재사용합니다.

- **목록 화면** (`Table` selectable+sortable, `Tabs`로 상태 필터, `Pagination`):
  `대기중 / 승인됨 / 반려됨` 탭, 컬럼: 제목, 카테고리, 신뢰도(Badge), 제안
  대상자, 생성일
- **상세 모달** (`Dialog`): AI의 설명 + **근거 섹션**(실행된 SQL과 결과를
  표로 그대로 노출 — "왜 이렇게 판단했는지" 사람이 직접 확인 가능해야 함) +
  제안 조치 + 제안 담당자(수정 가능한 `Select`)
- **액션**: 승인(그대로) / 수정 후 승인(담당자·마감일 변경) / 반려(사유
  `Textarea` 필수) / "다시 확인 요청"(같은 인사이트에 대해 에이전트가 추가
  쿼리를 돌려 재검증하도록 재트리거)
- 승인 시 `actions` 테이블에 레코드 생성 → 담당자에게 `Toast`/알림
  (`RightSidebar` Notifications) 발송, 완료 처리는 담당자가 직접 상태 변경

---

## 6. 회사 전체 문의 응답 (Q&A 에이전트)

- 기존에 만든 `AiPromptPage`가 그대로 프런트엔드 역할.
- 백엔드는 RAG: 질문 → `doc_embeddings`에서 유사 문서/데이터 검색 → 검색된
  내용만 컨텍스트로 주고 답변 생성 (컨텍스트 밖 추측 금지 프롬프트 규칙).
- 탐지 에이전트와 동일한 감사 로그(`audit_log`)에 모든 질문/답변/근거 기록 —
  "AI가 틀린 답을 줬다"는 신고가 들어왔을 때 재현 가능해야 함.
- 문의자의 권한에 따라 검색 대상 문서/데이터를 필터링 (탐지 에이전트와 같은
  row-level 권한 원칙).

---

## 7. 로컬 LLM 서빙 전략

역할에 따라 모델을 분리해서 라우팅하는 걸 추천합니다 (하나의 거대 모델에
전부 맡기면 비용·지연 둘 다 손해):

| 역할 | 추천 모델 크기 | 이유 |
| --- | --- | --- |
| 탐지 에이전트 (SQL 도구 호출, 추론) | 가장 큰 가용 모델 (예: Qwen2.5-72B, Llama 3.1-70B급) | 근거 기반 추론 품질이 곧 시스템 신뢰도 |
| Q&A 에이전트 (RAG 답변) | 중간 모델 (Qwen2.5-14B~32B) | 응답 속도가 중요, 근거는 검색 결과가 이미 좁혀줌 |
| 요약/문구 다듬기 (승인 큐 표시용) | 작은 모델 (7~8B) | 단순 변환 작업, 지연 최소화 |

서빙은 vLLM 또는 Ollama(+ OpenAI 호환 API)로 통일해서, 위 표의 역할별
모델을 같은 인터페이스로 호출하게 구성합니다. `pgvector` 확장을 Postgres에
설치하면 별도 벡터DB 없이 4번 표의 `doc_embeddings`를 그대로 씁니다.

---

## 8. 리스크와 대응

| 리스크 | 대응 |
| --- | --- |
| LLM이 그럴듯한 거짓 상관관계를 탐지로 제출 | evidence 강제 제출 + confidence 임계값 자동 폐기 + 사람 승인 게이트 (3중 방어) |
| 초반 반려율이 높아 담당자가 피로해짐 | 승인/반려 비율을 대시보드로 추적(StatCard) → 반려율이 높으면 탐지 빈도를 낮추거나 임계값을 올림 |
| 부서 간 데이터 권한 침범 | DB 레벨 row-level security, 화이트리스트 뷰만 노출 |
| 승인된 조치가 실제로 실행됐는지 추적 안 됨 | `actions.status`를 담당자가 직접 갱신, 일정 기간 `todo`로 남으면 리마인더 알림 |
| 모델이 반려된 이유를 학습하지 못함 | `review_note`를 주기적으로 모아 프롬프트 few-shot 예시로 반영 (재학습 아닌 프롬프트 개선으로 충분) |

---

## 9. 단계별 진행 순서 (제안)

1. **1단계 — Q&A만 먼저**: 이미 만든 `AiPromptPage` + RAG 백엔드만 붙여서
   문의 응답부터 운영. 리스크가 가장 낮고, 감사 로그/권한 구조를 먼저
   검증할 수 있음.
2. **2단계 — 탐지 에이전트 (읽기 전용, 알림만)**: 승인 워크플로우 없이
   "이런 인사이트가 있습니다"라고 알림만 보내는 단계로 먼저 운영해 정확도를
   관찰.
3. **3단계 — 승인 워크플로우 연결**: 검증 큐 UI(Table+Dialog) 연결, 승인 시
   `actions` 생성.
4. **4단계 — 이벤트 기반 트리거 + 담당자별 대시보드**: 실시간성 강화.

각 단계 전환은 이전 단계의 정확도/반려율 지표를 보고 판단하는 걸 권장합니다.

---

## 10. 참고

- 프런트엔드 컴포넌트: `design-system/`의 `Table`, `Dialog`, `Tabs`,
  `Toast`, `RightSidebar`, `AiPromptPage`를 그대로 재사용
- 전체 UI 톤/컴포넌트 규칙: `cnc_design.md`
