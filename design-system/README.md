# 코앤코 디자인시스템 (@coanko/design-system)

(주)코앤코시스템의 여러 업무용 웹앱에서 공통으로 사용할 UI 디자인시스템입니다.
React + TypeScript + CSS Modules로 구현되어 있으며, 각 웹앱에서 소스를 그대로
가져다 쓰거나 추후 사내 npm 패키지로 배포해 `import`해서 사용할 수 있습니다.

## 기반 자료

- **UI 레퍼런스**: 피그마 커뮤니티 [SnowUI Dashboard UI Kit](https://www.figma.com/community/file/1210542873091115123/dashboard-ui-kit-dashboard-free-admin-dashboard)
  의 레이아웃/spacing/radius 체계를 실측하여 반영했습니다.
- **브랜드 로고**: `src/assets/coanko-logo.png` ((주)코앤코시스템 로고, 로고 자체는 변형 없이 원본 사용)
- **브랜드 컬러**: 로고의 블루 톤에서 추출한 Primary 컬러(`#3D78C4` 계열)
- **폰트**: [SUIT](https://sun.fmkorea.com/) (Variable, CDN 로드)
- **아이콘**: 구글 [Material Symbols](https://fonts.google.com/icons) (Outlined, Variable, CDN 로드) —
  피그마 [Material 3 Design Kit](https://www.figma.com/design/1DxeRNHMR6P5YnmjZneTzQ) "Getting started" 문서에서
  안내하는 아이콘셋을 그대로 채택했습니다. 이 파일 자체에는 실제 컴포넌트가 없고 문서 페이지만 있어
  Figma에서 직접 추출하지 않고 표준 아이콘 폰트로 통합했습니다.

## 시작하기

```bash
cd design-system
npm install
npm run dev       # 데모 대시보드 페이지 실행 (http://localhost:5173)
npm run build     # 타입체크 + 빌드
```

## 구조

```
design-system/
  src/
    tokens/       # 컬러, 타이포그래피, spacing, radius 등 디자인 토큰 (TS)
    styles/       # SUIT 폰트, CSS 변수, 글로벌 스타일
    components/   # Button, Badge, Card, Input, Avatar, Tag, Sidebar, RightSidebar, Topbar,
                  # StatCard, Table, LineChart, DonutChart, BarList, StackedBarChart,
                  # Icon, Checkbox, Radio, Switch, Textarea, Select, Dialog, Tabs, Toast,
                  # Pagination, LoginPage, ChatMessage, ChatInput, AiPromptPage
    assets/       # 코앤코 로고
    index.ts      # 전체 barrel export
  demo/           # 로그인 + 대시보드 + 회원 관리 + AI 어시스턴트 샘플 페이지 (Vite dev 서버)
```

## 사용 예시

```tsx
import { Button, Card, StatCard, Sidebar, Topbar } from "@coanko/design-system";
import "@coanko/design-system/src/styles/global.css";
```

## 디자인 토큰

- **컬러**: `primary`(브랜드 블루), `blackAlpha`(SnowUI 키트 방식의 텍스트/보더 투명도 스텝),
  `surface`(배경), `pastel`(통계 카드/차트용), `success`/`warning`/`danger`/`info`(상태 뱃지용)
- **spacing / radius**: SnowUI 키트에서 실측한 4/8/12/16/20/24/28/40/80px, radius 8/12/16/20px 체계
- **타이포그래피**: SUIT 폰트, 12~36px 스케일

## 차트 컴포넌트

의존성 없이 순수 SVG/CSS로 구현했습니다 (별도 차트 라이브러리 미사용).

- `LineChart`: 듀얼 라인 + 영역 채우기 (예: 기간별 추이)
- `DonutChart`: 도넛 차트 + 범례
- `BarList`: 항목별 수평 막대 리스트 (예: 유입 채널)
- `StackedBarChart`: 카테고리별 누적 막대 차트 (예: 월별 마케팅 지표)

## 내부 업무화면용 컴포넌트

대시보드 외 CRUD성 업무화면(등록/수정/목록)을 위한 요소들입니다. `demo/AdminPage.tsx`에
회원 관리 화면 예시로 전부 조합되어 있습니다.

- `Icon`: Material Symbols 아이콘 래퍼 (`<Icon name="check" />`처럼 아이콘 이름으로 사용)
- 폼 요소: `Checkbox`, `Radio`, `Switch`, `Textarea`, `Select`
- `Dialog`: 모달 (Portal로 렌더링, ESC/배경 클릭으로 닫힘)
- `Tabs`: 탭 네비게이션
- `Toast` / `useToast`: 앱을 `<ToastProvider>`로 감싼 뒤 `const { toast } = useToast()`로 사용
- `Table`의 `sortable`/`selectable` 옵션과 `Pagination`: 목록 화면에서 정렬·행 선택·페이지네이션

## 로그인 화면

`LoginPage`는 좌측 브랜드 패널(그라데이션 + 로고 + 문구) + 우측 로그인 폼으로 구성된
전체 화면 컴포넌트입니다. `onSubmit(values)`으로 이메일/비밀번호/로그인 상태 유지 값을
전달받아 각 앱에서 실제 인증 로직을 연결하면 됩니다.

```tsx
<LoginPage
  onSubmit={({ email, password, remember }) => { /* 인증 처리 */ }}
  errorText={error}
  loading={loading}
  onForgotPassword={() => { /* ... */ }}
/>
```

데모(`demo/App.tsx`)에서는 로그인 전에는 `LoginPage`만 보이고, 로그인 성공 시
대시보드로 전환되며, Topbar의 로그아웃 버튼으로 다시 로그인 화면으로 돌아갈 수 있습니다.

## AI 프롬프트(챗) 화면

`AiPromptPage`는 빈 상태(로고 + 인사말 + 추천 질문 칩) → 대화 스레드 → 하단 고정
입력창으로 구성된 챗 UI 전체 화면입니다. 메시지 상태와 실제 AI 호출은 상위에서
관리합니다.

```tsx
<AiPromptPage
  messages={messages}          // { id, role: 'user' | 'assistant', content, time }[]
  onSend={(text) => { /* API 호출 후 setMessages */ }}
  pending={isAssistantTyping}  // true면 타이핑 인디케이터 표시
  suggestions={["이번 달 매출 요약해줘", "..."]}
/>
```

내부적으로 `ChatMessage`(말풍선 + 타이핑 인디케이터)와 `ChatInput`(자동 높이 조절
textarea + 전송 버튼, Enter 전송/Shift+Enter 줄바꿈)을 사용하며, 필요하면 두
컴포넌트를 따로 가져와 커스텀 레이아웃을 만들 수도 있습니다. 데모(`demo/AiPage.tsx`)는
`RightSidebar` 없이 전체 폭을 사용하는 예시입니다.

## 향후 작업

- 모바일 반응형 레이아웃 등 나머지 화면 요소 추가 반영
- 사내 npm 레지스트리로 패키지 배포하여 다른 업무시스템 저장소에서 버전 관리와 함께 설치
