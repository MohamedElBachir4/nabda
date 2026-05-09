import React from "react";
import { ScrollView, View, Platform, StyleSheet, ViewStyle, ScrollViewProps, StyleProp } from "react-native";
import { theme } from "../constants/theme";

interface ScrollWrapperProps extends ScrollViewProps {
  children: React.ReactNode;
  containerStyle?: StyleProp<ViewStyle>;
  contentContainerStyle?: StyleProp<ViewStyle>;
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
  style,
  ...props
}: ScrollWrapperProps) {
  if (Platform.OS === "web") {
    const flatStyle = StyleSheet.flatten(contentContainerStyle) || {};
    return (
      <View style={[styles.baseContainer, style, containerStyle, { position: "relative" as any }]}>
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
            padding: (flatStyle.padding as any) || 0,
            paddingHorizontal: (flatStyle.paddingHorizontal as any) || 0,
            paddingVertical: (flatStyle.paddingVertical as any) || 0,
            paddingTop: (flatStyle.paddingTop as any) || 0,
            paddingBottom: (flatStyle.paddingBottom as any) || 0,
            paddingLeft: (flatStyle.paddingLeft as any) || 0,
            paddingRight: (flatStyle.paddingRight as any) || 0,
          } as React.CSSProperties}
        >
          <View style={{
            maxWidth: (flatStyle.maxWidth as any) || "none",
            alignSelf: (flatStyle.alignSelf as any) || "stretch",
            width: "100%",
            display: "flex",
            flexDirection: "column",
          }}>
            {children}
          </View>
        </div>
      </View>
    );
  }

  return (
    <ScrollView
      {...props}
      style={[styles.baseContainer, style, containerStyle]}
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
