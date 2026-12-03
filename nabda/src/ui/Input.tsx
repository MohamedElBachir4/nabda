import React from "react";
import { View, Text, TextInput, StyleSheet, TextInputProps, Platform } from "react-native";
import { theme } from "../constants/theme";

interface Props extends TextInputProps {
  label?: string;
  error?: string;
}

export function Input({ label, error, style, ...rest }: Props) {
  return (
    <View style={styles.wrap}>
      {label ? <Text style={styles.label}>{label}</Text> : null}
      <TextInput
        placeholderTextColor={theme.colors.textLight}
        style={[styles.input, error ? styles.inputError : null, style]}
        {...rest}
      />
      {error ? <Text style={styles.error}>{error}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { marginBottom: 14 },
  label: {
    fontSize: theme.fontSize.sm,
    color: theme.colors.textSecondary,
    textAlign: "right",
    marginBottom: 6,
    fontWeight: theme.fontWeight.medium,
  },
  input: {
    backgroundColor: theme.colors.surfaceMuted,
    borderWidth: 1,
    borderColor: theme.colors.hairline,
    borderRadius: theme.borderRadius.lg,
    paddingHorizontal: 14,
    paddingVertical: Platform.OS === "web" ? 14 : 12,
    fontSize: theme.fontSize.base,
    color: theme.colors.textPrimary,
    textAlign: "right",
  },
  inputError: {
    borderColor: theme.colors.danger,
    backgroundColor: "#FEF2F2",
  },
  error: {
    marginTop: 6,
    color: theme.colors.danger,
    fontSize: theme.fontSize.xs,
    textAlign: "right",
  },
});
