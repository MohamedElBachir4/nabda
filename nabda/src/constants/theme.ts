// Color palette for نَبضة app — Soft Warm Feminine
export const colors = {
  // Primary
  primary: "#E8889A",      // Blush rose — CTAs, active
  primaryLight: "#FCDDE3", // Light blush
  primaryDark: "#C45D70",  // Dark rose

  // Secondary
  secondary: "#A8C5A0",    // Sage green
  secondaryLight: "#D6EAD3",
  secondaryDark: "#6A9B64",

  // Background
  background: "#FDF6EC",   // Warm cream/ivory
  cardBackground: "#FFFFFF",

  // Text
  textPrimary: "#3D2C2C",
  textSecondary: "#7A6060",
  textLight: "#B0A0A0",
  textMuted: "#B0A0A0",

  // Status
  success: "#6BBF8E",
  warning: "#F0A860",
  danger: "#E05C5C",

  // Section accent colors
  lavender: "#C9B8E8",
  peach: "#F5C9A0",
  skyBlue: "#90CAF9",
  lilac: "#CE93D8",
  mint: "#80CBC4",
  creamGold: "#F0D080",
  sage: "#A8C5A0",
  rose: "#E8889A",

  // Card border
  cardBorder: "#E8D5D5",

  // Neutrals
  white: "#FFFFFF",
  gray100: "#FAF5F0",
  gray200: "#F0E8E0",
  gray300: "#DDD0C8",
  gray400: "#BBA8A8",
  gray500: "#9E8E8E",
  gray600: "#7A6060",
  gray700: "#5C4040",
  gray800: "#3D2C2C",
  gray900: "#2A1A1A",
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
  sm: 4,
  md: 8,
  lg: 12,
  xl: 16,
  "2xl": 24,
  full: 9999,
};

export const fontSize = {
  xs: 12,
  sm: 14,
  base: 16,
  lg: 18,
  xl: 20,
  "2xl": 24,
  "3xl": 30,
  "4xl": 36,
  "5xl": 48,
};

export const fontWeight = {
  regular: "400" as const,
  medium: "500" as const,
  semiBold: "600" as const,
  bold: "700" as const,
};

export const shadows = {
  sm: {
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  md: {
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 4,
  },
  lg: {
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 8,
  },
};

export const theme = {
  colors,
  spacing,
  borderRadius,
  fontSize,
  fontWeight,
  shadows,
};

export type Theme = typeof theme;
