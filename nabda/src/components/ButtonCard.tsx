import React from "react";
import { TouchableOpacity, View, Text, StyleSheet } from "react-native";
import { theme } from "../constants/theme";

export interface ButtonCardProps {
  icon: string;
  label: string;
  subtitle?: string;
  color: string;
  onPress: () => void;
  disabled?: boolean;
}

export function ButtonCard({
  icon,
  label,
  subtitle,
  color,
  onPress,
  disabled = false,
}: ButtonCardProps) {
  return (
    <TouchableOpacity
      style={[styles.card, disabled && styles.cardDisabled]}
      onPress={onPress}
      activeOpacity={0.78}
      disabled={disabled}
    >
      <View style={[styles.iconBox, { backgroundColor: color + "30" }]}>
        <Text style={styles.icon}>{icon}</Text>
      </View>
      <Text style={styles.label} numberOfLines={2}>
        {label}
      </Text>
      {subtitle ? (
        <Text style={styles.subtitle} numberOfLines={1}>
          {subtitle}
        </Text>
      ) : null}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    backgroundColor: theme.colors.white,
    borderRadius: 20,
    borderWidth: 0.5,
    borderColor: theme.colors.cardBorder,
    padding: theme.spacing.md,
    alignItems: "flex-end",
    shadowColor: "#E8889A",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 3,
    minHeight: 100,
  },
  cardDisabled: {
    opacity: 0.45,
  },
  iconBox: {
    width: 44,
    height: 44,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: theme.spacing.sm,
  },
  icon: {
    fontSize: 22,
  },
  label: {
    fontSize: theme.fontSize.sm,
    fontWeight: theme.fontWeight.semiBold,
    color: theme.colors.textPrimary,
    textAlign: "right",
    lineHeight: 20,
  },
  subtitle: {
    fontSize: 11,
    color: theme.colors.textSecondary,
    textAlign: "right",
    marginTop: 3,
  },
});
