# 코앤코(CCS) 디자인 시스템 가이드 — `cnc_design.md`

> (주)코앤코시스템의 모든 내부 업무 웹앱이 공유하는 UI 디자인 시스템 스펙입니다.
> 이 파일을 새 프로젝트 루트에 두면, Claude Code가 해당 프로젝트에서 화면을 만들 때
> 아래 규칙과 토큰·컴포넌트를 그대로 따라 코앤코 브랜드와 일관된 UI를 생성합니다.

원본 구현체(레퍼런스 소스코드)는 `creamer95g-conco/calc2_vsc` 저장소의
`design-system/` 폴더에 있습니다 (React + TypeScript + CSS Modules). 새 프로젝트가
React 기반이면 이 폴더를 그대로 복사하거나 npm 패키지로 설치해서 컴포넌트를
재사용하고, 다른 스택이면 아래 토큰 값·컴포넌트 스펙을 동일하게 재구현하세요.

---

## 0. Claude Code를 위한 사용 규칙

새 프로젝트에서 UI를 만들 때 다음을 지켜주세요.

1. **임의로 색상·폰트·spacing·radius 값을 새로 정의하지 말 것.** 반드시 아래 "디자인
   토큰" 표의 값만 사용합니다. 표에 없는 값이 필요하면 가장 가까운 토큰으로
   대체하거나, 사용자에게 새 토큰 추가 여부를 확인합니다.
2. **로고는 원본 그대로만 사용.** 색상 변경, 재드로잉, 비율 왜곡 금지.
   (`design-system/src/assets/coanko-logo.png`)
3. **아이콘은 Material Symbols Outlined만 사용.** 다른 아이콘셋(Font Awesome,
   Heroicons 등)을 새로 추가하지 않습니다.
4. **폰트는 SUIT.** 한글/영문 모두 SUIT 하나로 통일합니다.
5. React 프로젝트라면 새 컴포넌트를 처음부터 만들기 전에 **먼저 아래 컴포넌트
   인벤토리에 이미 있는지 확인**하고, 있으면 재사용합니다.
6. 레이아웃은 아래 "레이아웃 패턴" 절의 구조(3단 대시보드, 목록/폼 화면, 로그인
   화면)를 기본값으로 따릅니다.

---

## 1. 브랜드 아이덴티티

- **회사명**: (주)코앤코시스템 (영문/약칭: CCS, Coanko System)
- **로고**: 파란색 그라데이션의 맞물린 원형 "CCS" 마크 + 하단 국문 워드마크
- **Primary 컬러**: 로고의 블루 톤에서 추출한 `#3D78C4` 계열
- **톤 & 무드**: 미니멀한 화이트 배경, 검정 투명도 기반 텍스트 위계, 파스텔 포인트
  컬러 — 피그마 커뮤니티 [SnowUI Dashboard UI Kit](https://www.figma.com/community/file/1210542873091115123/dashboard-ui-kit-dashboard-free-admin-dashboard)의
  레이아웃/스페이싱 체계를 기반으로 브랜드 블루를 입힌 스타일

## 2. 기술 스택 (레퍼런스 구현)

| 항목 | 값 |
| --- | --- |
| 프레임워크 | React 18 + TypeScript |
| 스타일링 | CSS Modules (별도 CSS 프레임워크 없음) |
| 차트 | 외부 라이브러리 없이 순수 SVG/CSS로 직접 구현 |
| 폰트 | [SUIT](https://sun.fmkorea.com/) (Variable, Google Fonts 아님 — jsDelivr CDN) |
| 아이콘 | [Material Symbols Outlined](https://fonts.google.com/icons) (Variable, Google Fonts CDN) |
| 빌드 도구 | Vite |

다른 스택(Vue, Next.js, plain HTML 등)에서도 이 문서의 토큰 값과 컴포넌트 스펙만
동일하게 맞추면 동일한 룩앤필을 재현할 수 있습니다.

---

## 3. 디자인 토큰

### 3.1 컬러

**Primary (브랜드 블루)**

| 토큰 | HEX |
| --- | --- |
| primary-50 | `#EEF4FC` |
| primary-100 | `#D7E6F7` |
| primary-200 | `#B0CDEF` |
| primary-300 | `#85B1E5` |
| primary-400 | `#5C96DA` |
| primary-500 | `#3D78C4` |
| primary-600 | `#2F5FA0` (버튼/링크 기본 강조) |
| primary-700 | `#274C81` (활성 네비게이션 텍스트) |
| primary-800 | `#203D68` |
| primary-900 | `#1A3153` |

**Black Alpha (텍스트/보더 위계 — 흰 배경 전제)**

| 토큰 | 값 | 용도 |
| --- | --- | --- |
| blackAlpha-4 | `rgba(0,0,0,0.04)` | 은은한 hover 배경 |
| blackAlpha-10 | `rgba(0,0,0,0.1)` | 구분선, 보더 |
| blackAlpha-20 | `rgba(0,0,0,0.2)` | placeholder, 비활성 보더 |
| blackAlpha-40 | `rgba(0,0,0,0.4)` | 보조 텍스트 |
| blackAlpha-80 | `rgba(0,0,0,0.8)` | 강조 아이콘 |
| blackAlpha-100 | `#1C1C1C` | 본문 텍스트 (순검정 대신 사용) |

**Surface**

| 토큰 | HEX | 용도 |
| --- | --- | --- |
| surface-base | `#FFFFFF` | 카드/입력창/헤더 배경 |
| surface-muted | `#F9F9FA` | 페이지 배경, 차트 블록 배경 |

**Pastel (통계 카드 · 차트 포인트 컬러)**

| 토큰 | HEX |
| --- | --- |
| pastel-brand | `#EEF4FC` |
| pastel-indigo | `#EDEEFC` |
| pastel-cyan | `#A0BCE8` |
| pastel-mint | `#6BE6D3` |
| pastel-blue | `#7DBBFF` |
| pastel-purple | `#B899EB` |
| pastel-green | `#71DD8C` |

**Semantic (상태 뱃지 · 알림)**

| 토큰 | 50 | 500 | 600 |
| --- | --- | --- | --- |
| success | `#EAFBF1` | `#16A34A` | `#15803D` |
| warning | `#FEF6E7` | `#F59E0B` | `#B45309` |
| danger | `#FDEDEC` | `#DC2626` | `#B91C1C` |
| info | `#EAF6FD` | `#0EA5E9` | `#0284C7` |

> `neutral` 슬레이트 스케일(0~900, `#FFFFFF`~`#0F172A`)도 초기 컴포넌트(Input, Card,
> Table 등) 일부에 남아 있습니다. 새로 만드는 컴포넌트는 `neutral` 대신 위의
> `blackAlpha` + `surface` 조합을 사용하세요.

### 3.2 Spacing

4px 배수 기반, SnowUI 키트 실측값과 동일합니다.

| 토큰 | px |
| --- | --- |
| space-1 | 4 |
| space-2 | 8 |
| space-3 | 12 |
| space-4 | 16 |
| space-5 | 20 |
| space-6 | 24 |
| space-7 / space-8 | 28 |
| space-10 | 40 |
| space-12 | 48 |
| space-16 | 80 |

### 3.3 Radius

| 토큰 | px | 용도 |
| --- | --- | --- |
| radius-xs | 6 | Kbd, 아주 작은 배지 |
| radius-sm | 8 | 아이콘 버튼, 태그 |
| radius-md | 12 | 버튼, 인풋, 네비게이션 아이템 |
| radius-lg | 16 | 다이얼로그, 검색창 |
| radius-xl | 20 | 카드, 통계 카드, 차트 블록 |
| radius-full | 9999 | 아바타, 스위치, 필 버튼 |

### 3.4 Shadow

| 토큰 | 값 |
| --- | --- |
| shadow-sm | `0 1px 2px rgba(15,23,42,0.06)` |
| shadow-md | `0 4px 12px rgba(15,23,42,0.08)` |
| shadow-lg | `0 12px 24px rgba(15,23,42,0.10)` |

### 3.5 타이포그래피

- **폰트**: `'SUIT', -apple-system, BlinkMacSystemFont, 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif`
- **폰트 크기**: xs 12 / sm 13 / base 14(본문 기본) / md 15 / lg 16 / xl 18 / 2xl 20 / 3xl 24 / 4xl 30 / 5xl 36 (px)
- **폰트 웨이트**: regular 400 / medium 500 / semibold 600 / bold 700
- **행간**: tight 1.25 / normal 1.5 / relaxed 1.7

폰트 로드 (CSS):

```css
@font-face {
  font-family: "SUIT";
  src: url("https://cdn.jsdelivr.net/gh/sunn-us/SUIT/fonts/variable/woff2/SUIT-Variable.woff2")
    format("woff2-variations");
  font-weight: 100 900;
  font-style: normal;
  font-display: swap;
}
```

---

## 4. 아이콘 — Material Symbols

구글 [Material 3 Design Kit](https://www.figma.com/design/1DxeRNHMR6P5YnmjZneTzQ) 문서가
안내하는 표준 아이콘 폰트를 그대로 채택했습니다 (해당 피그마 파일 자체에는 컴포넌트가
없고 "Material Symbols 플러그인/폰트를 쓰라"는 문서만 있음).

```css
@import url("https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200&display=block");
```

사용법 (리거처 폰트 — 아이콘 이름을 텍스트로 렌더링):

```tsx
<Icon name="check" />          {/* 기본 20px */}
<Icon name="close" size={16} />
<Icon name="check_circle" fill weight={600} color="var(--ccs-color-success-600)" />
```

아이콘 이름은 [fonts.google.com/icons](https://fonts.google.com/icons)에서 검색해서
그대로 문자열로 넣으면 됩니다 (예: `search`, `mail`, `logout`, `expand_more`,
`chevron_left`, `visibility`, `error`).

---

## 5. 컴포넌트 인벤토리

전부 `design-system/src/components/<이름>/`에 있고, `import { X } from "@coanko/design-system"`
한 곳에서 가져올 수 있습니다.

### 기본 요소

| 컴포넌트 | 설명 | 주요 props |
| --- | --- | --- |
| `Button` | 버튼 | `variant`: primary/secondary/outline/ghost/danger, `size`: sm/md/lg |
| `Badge` | 상태 뱃지 (알약형) | `tone`: neutral/primary/success/warning/danger/info |
| `Tag` | 제거 가능한 필터 칩 | `onRemove` |
| `Card` | 흰 배경 카드 컨테이너 | `title`, `subtitle`, `action` |
| `Avatar` | 아바타 (이미지 or 이니셜) | `src`, `name`, `size`: sm/md/lg |
| `Icon` | Material Symbols 아이콘 | `name`, `size`, `weight`, `fill`, `grade`, `color` |

### 폼 요소

| 컴포넌트 | 설명 | 비고 |
| --- | --- | --- |
| `Input` | 텍스트 입력 | `label`, `errorText` |
| `Textarea` | 여러 줄 입력 | `label`, `errorText` |
| `Select` | 네이티브 select 스타일링 | `options`, `placeholder` |
| `Checkbox` | 체크박스 | `label`, `indeterminate` (컨트롤드 사용 권장) |
| `Radio` | 라디오 버튼 | `label` (같은 `name`으로 그룹핑) |
| `Switch` | 토글 스위치 | `label` |

### 대시보드 레이아웃

| 컴포넌트 | 설명 |
| --- | --- |
| `Sidebar` | 좌측 네비게이션 (섹션 목록 + 로고, 212px 고정폭) |
| `RightSidebar` | 우측 패널 (Notifications / Activities / Contacts, 280px) |
| `Topbar` | 상단바 (breadcrumb, 검색창, 아이콘 액션, 유저 정보) |
| `StatCard` | 파스텔 배경 통계 카드 (라벨/값/증감률) |

### 데이터 표시

| 컴포넌트 | 설명 | 비고 |
| --- | --- | --- |
| `Table` | 데이터 테이블 | `sortable` 컬럼, `selectable`(체크박스 행) + `sort`/`onSortChange`, `selectedKeys`/`onSelectionChange` 컨트롤드 |
| `Pagination` | 페이지네이션 | `page`, `pageCount`, `onPageChange`, `totalLabel` |

### 차트 (외부 라이브러리 없이 순수 SVG/CSS)

| 컴포넌트 | 설명 |
| --- | --- |
| `LineChart` | 듀얼 라인 + 영역 채우기 (추이) |
| `DonutChart` | 도넛 차트 + 범례 |
| `BarList` | 항목별 수평 막대 리스트 |
| `StackedBarChart` | 카테고리별 누적 막대 차트 |

### 오버레이 / 피드백

| 컴포넌트 | 설명 | 비고 |
| --- | --- | --- |
| `Dialog` | 모달 | `open`, `onClose`, `title`, `footer`, ESC/배경 클릭으로 닫힘, Portal 렌더링 |
| `Tabs` | 탭 네비게이션 | `items`, `activeKey`, `onChange` |
| `Toast` / `useToast` | 토스트 알림 | 앱 최상단을 `<ToastProvider>`로 감싼 뒤 `const { toast } = useToast()` |

### 페이지 단위

| 컴포넌트 | 설명 |
| --- | --- |
| `LoginPage` | 좌측 브랜드 그라데이션 패널 + 우측 로그인 폼 (이메일/비밀번호/로그인 상태 유지/비밀번호 찾기) 전체 화면 |
| `AiPromptPage` | AI 챗 화면 (빈 상태 인사말+추천 질문 → 대화 스레드 → 하단 입력창). 메시지 상태/API 호출은 상위에서 관리 |
| `ChatMessage` | 챗 말풍선 (user/assistant, 타이핑 인디케이터 지원) — `AiPromptPage` 내부에서 사용, 단독 사용도 가능 |
| `ChatInput` | 자동 높이 textarea + 전송 버튼 (Enter 전송 / Shift+Enter 줄바꿈) |

---

## 6. 레이아웃 패턴

### 6.1 대시보드 3단 레이아웃

```
┌─────────┬──────────────────────────────┬─────────────┐
│ Sidebar │ Topbar                       │ RightSidebar│
│ (212px) ├──────────────────────────────┤ (280px)     │
│         │ 콘텐츠 영역 (padding 24px)    │             │
│         │ - 페이지 타이틀               │             │
│         │ - StatCard 그리드 (4열)       │             │
│         │ - LineChart                  │             │
│         │ - BarList + DonutChart (2열) │             │
│         │ - StackedBarChart            │             │
│         │ - Card + Table               │             │
└─────────┴──────────────────────────────┴─────────────┘
```

### 6.2 내부 업무화면 (목록/CRUD)

```
페이지 타이틀 + 서브타이틀
Tabs (전체/활성/비활성 등 상태 필터)
Card
  └ 필터 로우: Select/Switch 등 + 우측 정렬 액션 버튼
Card (제목 + "총 N명" 서브타이틀)
  └ Table (selectable + sortable 컬럼, 액션 컬럼에 "수정" 버튼)
  └ Pagination
Dialog (행의 "수정" 클릭 시 오픈 — Radio/Textarea/Checkbox 등 폼 포함, footer에 취소/저장)
```

저장·삭제·초대 등 액션 완료 시 `useToast()`로 성공/실패 피드백을 줍니다.

### 6.3 AI 프롬프트(챗) 화면

`AiPromptPage`를 Sidebar/Topbar 셸의 콘텐츠 영역에 그대로 넣습니다. 대화 화면은
가로 폭이 넓을수록 좋으므로 이 페이지에서는 `RightSidebar`를 렌더링하지 않는 것을
권장합니다.

```tsx
<AiPromptPage
  messages={messages}
  onSend={(text) => { /* AI API 호출 → setMessages */ }}
  pending={isAssistantTyping}
  suggestions={["이번 달 매출 요약해줘", "비활성 회원 목록 정리해줘"]}
/>
```

### 6.4 로그인 화면

`LoginPage` 컴포넌트를 그대로 사용:

```tsx
<LoginPage
  onSubmit={({ email, password, remember }) => { /* 인증 API 호출 */ }}
  errorText={error}
  loading={loading}
  onForgotPassword={() => { /* 비밀번호 재설정 안내 */ }}
/>
```

로그인 성공 전에는 `LoginPage`만 렌더링하고, 성공 시 3단 대시보드 레이아웃으로
전환합니다. 로그아웃은 Topbar의 `actions` 슬롯에 아이콘 버튼(`logout`)을 넣어
처리합니다.

---

## 7. 새 프로젝트에 적용하는 방법

**React 프로젝트인 경우**

1. `design-system/` 폴더를 새 프로젝트로 복사하거나(추후 사내 npm 패키지로 배포되면
   `npm install @coanko/design-system`), `src/index.ts`의 barrel export로 컴포넌트를
   가져옵니다.
2. 앱 진입점에서 `design-system/src/styles/global.css`를 import합니다 (SUIT 폰트,
   Material Symbols, CSS 변수 전부 포함).
3. 토스트를 쓸 계획이면 앱 최상단을 `<ToastProvider>`로 감쌉니다.
4. 로고 이미지(`src/assets/coanko-logo.png`)를 그대로 재사용합니다.
5. 화면 구성은 위 "레이아웃 패턴"을 기본 틀로 사용하고, 컴포넌트 인벤토리에 없는
   요소가 필요하면 기존 토큰/컴포넌트 스타일과 일관되게 새로 만든 뒤 이 문서에도
   추가해주세요.

**다른 스택(Vue, Next.js API 서버 없는 정적 사이트 등)인 경우**

- 위 디자인 토큰(컬러/스페이싱/라디우스/타이포그래피) 값을 해당 프로젝트의 스타일
  시스템(CSS 변수, Tailwind config, SCSS 변수 등)에 동일하게 옮겨 심습니다.
- 컴포넌트 인벤토리의 각 항목을 "설명" 열의 스펙대로 재구현합니다. 레퍼런스가
  필요하면 `design-system/src/components/<이름>/`의 TSX/CSS를 참고용으로 확인하세요.

---

## 8. 참고 리소스

- 원본 저장소: `creamer95g-conco/calc2_vsc` → `design-system/` (React 레퍼런스 구현 + `demo/`)
- 피그마 SnowUI Dashboard UI Kit (레이아웃/스페이싱/컴포넌트 구조 기준):
  https://www.figma.com/community/file/1210542873091115123/dashboard-ui-kit-dashboard-free-admin-dashboard
- 피그마 Material 3 Design Kit (아이콘 기준): https://www.figma.com/design/1DxeRNHMR6P5YnmjZneTzQ
- SUIT 폰트: https://sun.fmkorea.com/
- Material Symbols: https://fonts.google.com/icons
