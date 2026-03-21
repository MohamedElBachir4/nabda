import React from "react";
import { ScrollView, View, Platform, StyleSheet, ViewStyle, ScrollViewProps } from "react-native";
import { theme } from "../constants/theme";

interface ScrollWrapperProps extends ScrollViewProps {
  children: React.ReactNode;
  containerStyle?: ViewStyle;
  contentContainerStyle?: ViewStyle;
}

/**
 * A reliable cross-platform scroll wrapper.
 * On Web: Uses a native <div> with overflowY: auto to bypass flex height issues.
 * On Native: Uses standard ScrollView.
 */
export function ScrollWrapper({
  children,
  containerStyle,
  contentContainerStyle,
  ...props
}: ScrollWrapperProps) {
  if (Platform.OS === "web") {
    return (
      <View style={[styles.baseContainer, containerStyle, { position: "relative" as any }]}>
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            display: "flex",
            flexDirection: "column",
            overflowY: "auto",
            overflowX: "hidden",
            padding: (contentContainerStyle?.padding as any) || 0,
            paddingHorizontal: (contentContainerStyle?.paddingHorizontal as any) || 0,
            paddingVertical: (contentContainerStyle?.paddingVertical as any) || 0,
            paddingTop: (contentContainerStyle?.paddingTop as any) || 0,
            paddingBottom: (contentContainerStyle?.paddingBottom as any) || 0,
            paddingLeft: (contentContainerStyle?.paddingLeft as any) || 0,
            paddingRight: (contentContainerStyle?.paddingRight as any) || 0,
          } as React.CSSProperties}
        >
          {children}
        </div>
      </View>
    );
  }

  return (
    <ScrollView
      {...props}
      style={[styles.baseContainer, containerStyle]}
      contentContainerStyle={contentContainerStyle}
    >
      {children}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  baseContainer: {
    flex: 1,
    minHeight: 0,
    ...(Platform.OS === "web" ? { height: "100%" as any } : {}),
  },
});
