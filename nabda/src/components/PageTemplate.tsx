import React from "react";
import { View, StyleSheet, Platform, ViewStyle, StyleProp } from "react-native";
import { theme } from "../constants/theme";
import { brand } from "../constants/brand";
import { Screen } from "./Screen";
import { ScrollWrapper } from "./ScrollWrapper";
import { PageHeader } from "../ui/PageHeader";
import { LoadingState } from "../ui/LoadingState";

interface PageTemplateProps {
  title: string;
  subtitle?: string;
  kicker?: string;
  onBack?: () => void;
  right?: React.ReactNode;
  hero?: React.ReactNode;
  footer?: React.ReactNode;
  children?: React.ReactNode;
  /** When false, content is not wrapped in ScrollWrapper (useful for chat/lists). */
  scroll?: boolean;
  loading?: boolean;
  loadingMessage?: string;
  contentStyle?: StyleProp<ViewStyle>;
  /** Extra bottom padding for tab bar / safe area. */
  bottomInset?: number;
}

/**
 * Shared page chrome matching the home template:
 * soft Screen background + centered padded column + PageHeader.
 */
export function PageTemplate({
  title,
  subtitle,
  kicker,
  onBack,
  right,
  hero,
  footer,
  children,
  scroll = true,
  loading = false,
  loadingMessage,
  contentStyle,
  bottomInset = 40,
}: PageTemplateProps) {
  if (loading) {
    return <LoadingState message={loadingMessage || "جاري التحميل..."} />;
  }

  const body = (
    <>
      <PageHeader
        title={title}
        subtitle={subtitle}
        kicker={kicker ?? brand.kicker}
        onBack={onBack}
        right={right}
      />
      {hero ? <View style={styles.hero}>{hero}</View> : null}
      {children}
      {footer ? <View style={styles.footer}>{footer}</View> : null}
      <View style={{ height: bottomInset }} />
    </>
  );

  return (
    <Screen>
      {scroll ? (
        <ScrollWrapper
          contentContainerStyle={[styles.scroll, contentStyle]}
          showsVerticalScrollIndicator={false}
        >
          {body}
        </ScrollWrapper>
      ) : (
        <View style={[styles.fixed, contentStyle]}>{body}</View>
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  scroll: {
    paddingHorizontal: theme.layout.pagePadding,
    paddingTop: theme.spacing.lg,
    ...(Platform.OS === "web"
      ? { maxWidth: theme.layout.maxWidth, alignSelf: "center", width: "100%" as any }
      : {}),
  },
  fixed: {
    flex: 1,
    minHeight: 0,
    paddingHorizontal: theme.layout.pagePadding,
    paddingTop: theme.spacing.lg,
    ...(Platform.OS === "web"
      ? { maxWidth: theme.layout.maxWidth, alignSelf: "center", width: "100%" as any }
      : {}),
  },
  hero: { marginBottom: theme.spacing.lg },
  footer: { marginTop: theme.spacing.lg },
});
