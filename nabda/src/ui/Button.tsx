import React from "react";
import {
  TouchableOpacity,
  Text,
  StyleSheet,
  ActivityIndicator,
  ViewStyle,
  TextStyle,
  Platform,
} from "react-native";
import { theme } from "../constants/theme";

type Variant = "primary" | "secondary" | "ghost" | "danger";

interface Props {
  title: string;
  onPress: () => void;
  loading?: boolean;
  disabled?: boolean;
  variant?: Variant;
  style?: ViewStyle;
  textStyle?: TextStyle;
}

export function Button({
  title,
  onPress,
  loading = false,
  disabled = false,
  variant = "primary",
  style,
  textStyle,
}: Props) {
  const isDisabled = disabled || loading;
  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={isDisabled}
      activeOpacity={0.85}
      style={[
        styles.base,
        styles[variant],
        isDisabled && styles.disabled,
        style,
      ]}
    >
      {loading ? (
        <ActivityIndicator
          color={variant === "ghost" || variant === "secondary" ? theme.colors.primary : theme.colors.white}
        />
      ) : (
        <Text style={[styles.text, styles[`${variant}Text` as const], textStyle]}>{title}</Text>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  base: {
    borderRadius: theme.borderRadius.lg,
    paddingVertical: 15,
    paddingHorizontal: 20,
    alignItems: "center",
    justifyContent: "center",
    minHeight: 52,
    ...(Platform.OS === "web" ? ({ cursor: "pointer", transition: "transform 140ms ease" } as any) : {}),
  },
  primary: { backgroundColor: theme.colors.primary },
  secondary: {
    backgroundColor: theme.colors.white,
    borderWidth: 1.5,
    borderColor: theme.colors.primary,
  },
  ghost: { backgroundColor: "transparent" },
  danger: { backgroundColor: theme.colors.danger },
  disabled: { opacity: 0.55 },
  text: {
    fontSize: theme.fontSize.base,
    fontWeight: theme.fontWeight.bold,
  },
  primaryText: { color: theme.colors.white },
  secondaryText: { color: theme.colors.primary },
  ghostText: { color: theme.colors.textSecondary, fontWeight: theme.fontWeight.semiBold },
  dangerText: { color: theme.colors.white },
});
