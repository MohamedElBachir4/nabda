import React from "react";
import { View, Text, ActivityIndicator, StyleSheet } from "react-native";
import { theme } from "../constants/theme";
import { Screen } from "../components/Screen";

interface Props {
  message?: string;
  fullScreen?: boolean;
}

export function LoadingState({ message = "جاري التحميل...", fullScreen = true }: Props) {
  const body = (
    <View style={styles.box}>
      <ActivityIndicator size="large" color={theme.colors.primary} />
      <Text style={styles.text}>{message}</Text>
    </View>
  );
  if (!fullScreen) return body;
  return <Screen>{body}</Screen>;
}

const styles = StyleSheet.create({
  box: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: 12,
    padding: 24,
  },
  text: {
    color: theme.colors.textSecondary,
    fontSize: theme.fontSize.sm,
  },
});
