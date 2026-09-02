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
                  # StatCard, Table, LineChart, DonutChart, BarList, StackedBarChart
    assets/       # 코앤코 로고
    index.ts      # 전체 barrel export
  demo/           # 컴포넌트를 조합한 샘플 대시보드 페이지 (Vite dev 서버)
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

## 향후 작업

- 모바일 반응형 레이아웃 등 나머지 화면 요소 추가 반영
- 사내 npm 레지스트리로 패키지 배포하여 다른 업무시스템 저장소에서 버전 관리와 함께 설치
