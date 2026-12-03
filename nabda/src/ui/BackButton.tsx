import React from "react";
import { TouchableOpacity, View, Text, StyleSheet } from "react-native";
import { theme } from "../constants/theme";
import { Icon } from "./Icon";

interface Props {
  onPress: () => void;
  label?: string;
}

export function BackButton({ onPress, label = "رجوع" }: Props) {
  return (
    <TouchableOpacity
      onPress={onPress}
      style={styles.wrap}
      hitSlop={{ top: 12, bottom: 12, left: 12, right: 12 }}
      activeOpacity={0.8}
    >
      <View style={styles.chip}>
        <Text style={styles.label}>{label}</Text>
        <Icon name="chevronRight" size={16} color={theme.colors.primary} strokeWidth={2.4} />
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  wrap: { alignSelf: "flex-start", marginBottom: theme.spacing.sm },
  chip: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    backgroundColor: theme.colors.surface,
    paddingHorizontal: 14,
    paddingVertical: 9,
    borderRadius: theme.borderRadius.full,
    borderWidth: 1,
    borderColor: theme.colors.hairline,
    ...theme.shadows.sm,
  },
  label: {
    fontSize: 13,
    fontWeight: theme.fontWeight.semiBold,
    color: theme.colors.textSecondary,
  },
});
