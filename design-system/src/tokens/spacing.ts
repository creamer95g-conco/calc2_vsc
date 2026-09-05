// 4/8/12/16/20/24/28/40/80 스케일은 피그마 커뮤니티 "SnowUI" Dashboard UI Kit의
// 실제 spacing 변수(4, 8, 12, 16, 20, 24, 28, 40, 80)를 그대로 채택.
export const spacing = {
  0: "0px",
  1: "4px",
  2: "8px",
  3: "12px",
  4: "16px",
  5: "20px",
  6: "24px",
  7: "28px",
  8: "28px",
  10: "40px",
  12: "48px",
  16: "80px",
} as const;

// sm/md/lg/xl은 SnowUI 키트의 실측 radius(8, 12, 16, 20)에 대응.
export const radius = {
  xs: "6px",
  sm: "8px",
  md: "12px",
  lg: "16px",
  xl: "20px",
  full: "9999px",
} as const;

export const shadow = {
  sm: "0 1px 2px rgba(15, 23, 42, 0.06)",
  md: "0 4px 12px rgba(15, 23, 42, 0.08)",
  lg: "0 12px 24px rgba(15, 23, 42, 0.10)",
} as const;
