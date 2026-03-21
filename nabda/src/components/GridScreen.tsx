import React from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Platform,
} from "react-native";
import { theme } from "../constants/theme";
import { ButtonCard, ButtonCardProps } from "./ButtonCard";

interface GridScreenProps {
  title: string;
  onBack?: () => void;
  heroCard?: React.ReactNode;
  buttons: ButtonCardProps[];
  /** Extra content rendered below the grid */
  footer?: React.ReactNode;
}

export function GridScreen({
  title,
  onBack,
  heroCard,
  buttons,
  footer,
}: GridScreenProps) {
  // Split buttons into pairs for the 2-column grid
  const rows: ButtonCardProps[][] = [];
  for (let i = 0; i < buttons.length; i += 2) {
    rows.push(buttons.slice(i, i + 2));
  }

  return (
    <View style={styles.container}>
      {/* Back button */}
      {onBack && (
        <TouchableOpacity onPress={onBack} style={styles.backButton} hitSlop={{ top: 12, bottom: 12, left: 12, right: 12 }}>
          <Text style={styles.backText}>← رجوع</Text>
        </TouchableOpacity>
      )}

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Title */}
        <Text style={styles.title}>{title}</Text>

        {/* Optional hero card */}
        {heroCard && <View style={styles.heroSlot}>{heroCard}</View>}

        {/* 2-column button grid */}
        <View style={styles.grid}>
          {rows.map((row, rowI) => (
            <View key={rowI} style={styles.row}>
              {row.map((btn, colI) => (
                <ButtonCard key={colI} {...btn} />
              ))}
              {/* If odd number, fill last slot with empty space */}
              {row.length === 1 && <View style={styles.emptyCell} />}
            </View>
          ))}
        </View>

        {footer && <View style={styles.footer}>{footer}</View>}
        <View style={{ height: 40 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
    paddingTop: theme.spacing["3xl"],
    // On web, flex:1 alone doesn't give a bounded height — we need an explicit one
    ...(Platform.OS === "web" ? { height: "100%" as any } : {}),
  },
  backButton: {
    marginHorizontal: theme.spacing.xl,
    marginBottom: theme.spacing.sm,
    alignSelf: "flex-start",
  },
  backText: {
    fontSize: 13,
    color: theme.colors.textSecondary,
    fontWeight: theme.fontWeight.medium,
  },
  scroll: {
    flex: 1,
    // On web, make overflow scrollable explicitly
    ...(Platform.OS === "web" ? { overflow: "auto" as any } : {}),
  },
  scrollContent: {
    paddingHorizontal: theme.spacing.xl,
    paddingBottom: theme.spacing.xl,
  },
  title: {
    fontSize: theme.fontSize["2xl"],
    fontWeight: theme.fontWeight.bold,
    color: theme.colors.textPrimary,
    textAlign: "right",
    marginBottom: theme.spacing.lg,
  },
  heroSlot: {
    marginBottom: theme.spacing.lg,
  },
  grid: {
    gap: theme.spacing.md,
  },
  row: {
    flexDirection: "row",
    gap: theme.spacing.md,
  },
  emptyCell: {
    flex: 1,
  },
  footer: {
    marginTop: theme.spacing.lg,
  },
});
