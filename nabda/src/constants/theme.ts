/**
 * Design system — "تسعة أشهر بأمان"
 * Palette derived from the brand logo: soft rose, sage leaf, warm blush canvas.
 */

export const colors = {
  primary: "#D48A92",
  primaryLight: "#F6E4E1",
  primaryDark: "#C46B75",
  primaryMuted: "#E9969A",

  secondary: "#8FAEAA",
  secondaryLight: "#E4EFED",
  secondaryDark: "#6F9490",

  background: "#F7E8E2",
  backgroundAlt: "#F0DDD6",
  ink: "#3A3032",
  heroFrom: "#E9969A",
  heroTo: "#C46B75",
  tealSoft: "#E8F2F0",
  roseSoft: "#F8ECE8",
  cardBackground: "#FFFFFF",
  surface: "#FFFFFF",
  surfaceMuted: "#FBF3F0",
  overlay: "rgba(58, 48, 50, 0.42)",

  textPrimary: "#3A3032",
  textSecondary: "#6B5E61",
  textLight: "#A8989B",
  textMuted: "#A8989B",
  textOnPrimary: "#FFFFFF",

  success: "#6F9490",
  warning: "#D4A373",
  danger: "#C45C66",
  info: "#7FA3B8",

  // Module accents (harmonized with logo)
  lavender: "#C9A8B8",
  peach: "#E5A88A",
  skyBlue: "#8FA8B8",
  lilac: "#C9A0B4",
  mint: "#8FAEAA",
  creamGold: "#D4B48A",
  sage: "#8FAEAA",
  rose: "#D48A92",

  cardBorder: "#EBD5CF",
  hairline: "#EBD5CF",
  focus: "#D48A92",

  white: "#FFFFFF",
  gray100: "#FBF3F0",
  gray200: "#EBD5CF",
  gray300: "#DCC4BE",
  gray400: "#A8989B",
  gray500: "#6B5E61",
  gray600: "#564A4D",
  gray700: "#3A3032",
  gray800: "#2C2426",
  gray900: "#1F191A",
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
    shadowColor: "#3A3032",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 4,
    elevation: 1,
  },
  md: {
    shadowColor: "#3A3032",
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.08,
    shadowRadius: 24,
    elevation: 3,
  },
  lg: {
    shadowColor: "#3A3032",
    shadowOffset: { width: 0, height: 18 },
    shadowOpacity: 0.12,
    shadowRadius: 36,
    elevation: 6,
  },
  xl: {
    shadowColor: "#3A3032",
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
