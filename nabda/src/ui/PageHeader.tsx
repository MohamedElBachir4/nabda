import React from "react";
import { View, Text, StyleSheet, Platform } from "react-native";
import { theme } from "../constants/theme";
import { BackButton } from "./BackButton";

interface Props {
  title: string;
  subtitle?: string;
  kicker?: string;
  onBack?: () => void;
  right?: React.ReactNode;
}

export function PageHeader({ title, subtitle, kicker, onBack, right }: Props) {
  return (
    <View style={styles.wrap}>
      {onBack || right ? (
        <View style={styles.topRow}>
          {onBack ? <BackButton onPress={onBack} /> : <View />}
          {right}
        </View>
      ) : null}
      {kicker ? <Text style={styles.kicker}>{kicker}</Text> : null}
      <Text style={styles.title}>{title}</Text>
      {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { marginBottom: theme.spacing.lg },
  topRow: {
    flexDirection: "row-reverse",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: theme.spacing.sm,
  },
  kicker: {
    color: theme.colors.primary,
    fontSize: 12,
    fontWeight: theme.fontWeight.bold,
    textAlign: "right",
    marginBottom: 4,
    letterSpacing: 0.4,
  },
  title: {
    color: theme.colors.ink,
    fontSize: 28,
    fontWeight: "800",
    textAlign: "right",
    lineHeight: 38,
    ...(Platform.OS === "web" ? ({ fontFamily: theme.fonts.brand } as any) : {}),
  },
  subtitle: {
    marginTop: 4,
    color: theme.colors.textSecondary,
    fontSize: theme.fontSize.sm,
    textAlign: "right",
    lineHeight: 22,
  },
});
