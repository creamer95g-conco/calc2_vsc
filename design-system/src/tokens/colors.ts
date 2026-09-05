// 코앤코시스템(CCS) 로고의 블루 톤에서 추출한 브랜드 프라이머리 컬러 + 피그마 커뮤니티
// "SnowUI" Dashboard UI Kit(https://www.figma.com/community/file/1210542873091115123)의
// 뉴트럴/서페이스 톤 체계를 결합한 팔레트.
export const colors = {
  primary: {
    50: "#EEF4FC",
    100: "#D7E6F7",
    200: "#B0CDEF",
    300: "#85B1E5",
    400: "#5C96DA",
    500: "#3D78C4",
    600: "#2F5FA0",
    700: "#274C81",
    800: "#203D68",
    900: "#1A3153",
  },
  neutral: {
    0: "#FFFFFF",
    50: "#F8FAFC",
    100: "#F1F5F9",
    200: "#E2E8F0",
    300: "#CBD5E1",
    400: "#94A3B8",
    500: "#64748B",
    600: "#475569",
    700: "#334155",
    800: "#1E293B",
    900: "#0F172A",
  },
  success: {
    50: "#EAFBF1",
    500: "#16A34A",
    600: "#15803D",
  },
  warning: {
    50: "#FEF6E7",
    500: "#F59E0B",
    600: "#B45309",
  },
  danger: {
    50: "#FDEDEC",
    500: "#DC2626",
    600: "#B91C1C",
  },
  info: {
    50: "#EAF6FD",
    500: "#0EA5E9",
    600: "#0284C7",
  },
  // SnowUI 커뮤니티 키트의 텍스트/보더 체계: 흰 배경 위 검정 투명도 스텝.
  blackAlpha: {
    4: "rgba(0, 0, 0, 0.04)",
    10: "rgba(0, 0, 0, 0.1)",
    20: "rgba(0, 0, 0, 0.2)",
    40: "rgba(0, 0, 0, 0.4)",
    80: "rgba(0, 0, 0, 0.8)",
    100: "#1C1C1C",
  },
  surface: {
    base: "#FFFFFF",
    muted: "#F9F9FA",
  },
  // 통계 카드/차트 범례용 파스텔 팔레트 (SnowUI 키트에서 추출, primary 톤 하나를 코앤코 블루로 대체).
  pastel: {
    brand: "#EEF4FC",
    indigo: "#EDEEFC",
    cyan: "#A0BCE8",
    mint: "#6BE6D3",
    blue: "#7DBBFF",
    purple: "#B899EB",
    green: "#71DD8C",
  },
} as const;

export type ColorToken = typeof colors;
