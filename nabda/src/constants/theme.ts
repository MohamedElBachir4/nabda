// Color palette for نَبضة app
export const colors = {
  // Primary colors
  primary: "#C084C8", // Purple for CTAs
  primaryLight: "#E8C4E8", // Light purple
  primaryDark: "#9B5B9E", // Dark purple

  // Background colors
  background: "#FFF5F5", // Soft pink background
  cardBackground: "#FFFFFF", // White cards

  // Text colors
  textPrimary: "#4A4A4A", // Dark gray
  textSecondary: "#8B8B8B", // Medium gray
  textLight: "#B8B8B8", // Light gray

  // Accent colors
  accent: "#F4A4B4", // Pink accent
  success: "#81C784", // Green for success
  warning: "#FFB74D", // Orange for warnings
  danger: "#E57373", // Red for danger signs

  // Neutral colors
  white: "#FFFFFF",
  gray100: "#F5F5F5",
  gray200: "#EEEEEE",
  gray300: "#E0E0E0",
  gray400: "#BDBDBD",
  gray500: "#9E9E9E",
  gray600: "#757575",
  gray700: "#616161",
  gray800: "#424242",
  gray900: "#212121",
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
