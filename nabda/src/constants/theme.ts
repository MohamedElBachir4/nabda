/**
 * Nabda Design System — "Lumen"
 * Cool canvas + modern rose + soft teal. Arabic-first typography (Cairo).
 */

export const colors = {
  primary: "#E11D48",
  primaryLight: "#FFE4E6",
  primaryDark: "#BE123C",
  primaryMuted: "#FB7185",

  secondary: "#0F766E",
  secondaryLight: "#CCFBF1",
  secondaryDark: "#115E59",

  background: "#F3F5FA",
  backgroundAlt: "#E9EDF5",
  ink: "#0B1220",
  heroFrom: "#F43F5E",
  heroTo: "#9F1239",
  tealSoft: "#E6F7F4",
  roseSoft: "#FFF1F3",
  cardBackground: "#FFFFFF",
  surface: "#FFFFFF",
  surfaceMuted: "#F8FAFC",
  overlay: "rgba(15, 23, 42, 0.45)",

  textPrimary: "#0F172A",
  textSecondary: "#475569",
  textLight: "#94A3B8",
  textMuted: "#94A3B8",
  textOnPrimary: "#FFFFFF",

  success: "#059669",
  warning: "#D97706",
  danger: "#DC2626",
  info: "#0284C7",

  // Module accents
  lavender: "#7C6FAF",
  peach: "#EA8C55",
  skyBlue: "#0284C7",
  lilac: "#A8559A",
  mint: "#0D9488",
  creamGold: "#CA8A04",
  sage: "#4D7C6F",
  rose: "#E11D48",

  cardBorder: "#E2E8F0",
  hairline: "#E2E8F0",
  focus: "#E11D48",

  white: "#FFFFFF",
  gray100: "#F8FAFC",
  gray200: "#E2E8F0",
  gray300: "#CBD5E1",
  gray400: "#94A3B8",
  gray500: "#64748B",
  gray600: "#475569",
  gray700: "#334155",
  gray800: "#1E293B",
  gray900: "#0F172A",
  black: "#000000",
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  "2xl": 48,
  "3xl": 64,
};

export const borderRadius = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 22,
  "2xl": 30,
  full: 9999,
};

export const fontSize = {
  xs: 12,
  sm: 14,
  base: 16,
  lg: 18,
  xl: 20,
  "2xl": 28,
  "3xl": 36,
  "4xl": 44,
  "5xl": 56,
};

export const fontWeight = {
  regular: "400" as const,
  medium: "500" as const,
  semiBold: "600" as const,
  bold: "700" as const,
};

export const fonts = {
  brand: "Cairo, 'Segoe UI', Tahoma, sans-serif",
  body: "Cairo, 'Segoe UI', Tahoma, sans-serif",
  display: "Cairo, 'Segoe UI', Tahoma, sans-serif",
};

export const shadows = {
  sm: {
    shadowColor: "#0F172A",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 1,
  },
  md: {
    shadowColor: "#0F172A",
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.07,
    shadowRadius: 24,
    elevation: 3,
  },
  lg: {
    shadowColor: "#0F172A",
    shadowOffset: { width: 0, height: 18 },
    shadowOpacity: 0.12,
    shadowRadius: 36,
    elevation: 6,
  },
  xl: {
    shadowColor: "#0F172A",
    shadowOffset: { width: 0, height: 24 },
    shadowOpacity: 0.14,
    shadowRadius: 48,
    elevation: 8,
  },
};

export const layout = {
  maxWidth: 960,
  authMaxWidth: 440,
  pagePadding: 24,
  sidebarWidth: 280,
  tabBarHeight: 68,
  desktopBreakpoint: 1024,
};

/** Web-only CSS gradient helper; falls back to a solid color on native. */
export function gradient(from: string, to: string, angle = 135): any {
  // eslint-disable-next-line @typescript-eslint/no-var-requires
  const isWeb = require("react-native").Platform.OS === "web";
  return isWeb
    ? { backgroundImage: `linear-gradient(${angle}deg, ${from}, ${to})`, backgroundColor: from }
    : { backgroundColor: from };
}

export const theme = {
  colors,
  spacing,
  borderRadius,
  fontSize,
  fontWeight,
  fonts,
  shadows,
  layout,
};

export type Theme = typeof theme;
