import React from "react";
import { ScrollView, View, Platform, StyleSheet, ViewStyle, ScrollViewProps, StyleProp } from "react-native";
import { theme } from "../constants/theme";

interface ScrollWrapperProps extends React.PropsWithChildren<ScrollViewProps> {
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
    const num = (v: any) => (typeof v === "number" ? v : 0);
    const base = num(flatStyle.padding);
    const pad = {
      top: num(flatStyle.paddingTop) || num(flatStyle.paddingVertical) || base,
      bottom: num(flatStyle.paddingBottom) || num(flatStyle.paddingVertical) || base,
      left: num(flatStyle.paddingLeft) || num(flatStyle.paddingHorizontal) || base,
      right: num(flatStyle.paddingRight) || num(flatStyle.paddingHorizontal) || base,
    };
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
            boxSizing: "border-box",
            paddingTop: pad.top,
            paddingBottom: pad.bottom,
            paddingLeft: pad.left,
            paddingRight: pad.right,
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
