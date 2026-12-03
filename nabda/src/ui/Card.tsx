import React from "react";
import { View, StyleSheet, ViewStyle, StyleProp } from "react-native";
import { theme } from "../constants/theme";

interface Props {
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
  padded?: boolean;
  variant?: "default" | "soft" | "flat";
}

export function Card({ children, style, padded = true, variant = "default" }: Props) {
  return (
    <View
      style={[
        styles.card,
        variant === "soft" && styles.soft,
        variant === "flat" && styles.flat,
        padded && styles.padded,
        style,
      ]}
    >
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.borderRadius.xl,
    borderWidth: 1,
    borderColor: theme.colors.hairline,
    ...theme.shadows.sm,
  },
  soft: {
    backgroundColor: theme.colors.surfaceMuted,
    shadowOpacity: 0,
    elevation: 0,
  },
  flat: {
    shadowOpacity: 0,
    elevation: 0,
  },
  padded: { padding: theme.spacing.lg },
});
