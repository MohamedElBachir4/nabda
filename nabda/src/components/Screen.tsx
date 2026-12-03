import React from "react";
import { View, StyleSheet, Platform, ViewStyle, StyleProp } from "react-native";
import { theme } from "../constants/theme";

interface ScreenProps {
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
  variant?: "default" | "auth";
}

export function Screen({ children, style, variant = "default" }: ScreenProps) {
  return (
    <View style={[styles.base, variant === "auth" && styles.auth, style]}>
      {Platform.OS === "web" ? (
        <>
          <View pointerEvents="none" style={styles.orbA} />
          <View pointerEvents="none" style={styles.orbB} />
        </>
      ) : null}
      <View style={styles.content}>{children}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  base: {
    flex: 1,
    minHeight: 0,
    backgroundColor: theme.colors.background,
    ...(Platform.OS === "web" ? { height: "100%" as any, overflow: "hidden" as any } : {}),
  },
  auth: { backgroundColor: "#EDF1F8" },
  orbA: {
    position: "absolute",
    top: -160,
    right: -120,
    width: 380,
    height: 380,
    borderRadius: 190,
    backgroundColor: theme.colors.primaryLight,
    opacity: 0.55,
  },
  orbB: {
    position: "absolute",
    bottom: -140,
    left: -100,
    width: 320,
    height: 320,
    borderRadius: 160,
    backgroundColor: theme.colors.secondaryLight,
    opacity: 0.45,
  },
  content: { flex: 1, minHeight: 0, zIndex: 1 },
});
