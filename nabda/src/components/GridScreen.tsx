import React from "react";
import { View, StyleSheet, Image, ImageSourcePropType, Text } from "react-native";
import { theme } from "../constants/theme";
import { ButtonCard, ButtonCardProps } from "./ButtonCard";
import { PageTemplate } from "./PageTemplate";
import { useLayout } from "../hooks/useLayout";

interface GridScreenProps {
  title: string;
  subtitle?: string;
  kicker?: string;
  onBack?: () => void;
  heroCard?: React.ReactNode;
  heroImage?: ImageSourcePropType;
  heroCaption?: string;
  buttons: ButtonCardProps[];
  footer?: React.ReactNode;
}

export function GridScreen({
  title,
  subtitle,
  kicker,
  onBack,
  heroCard,
  heroImage,
  heroCaption,
  buttons,
  footer,
}: GridScreenProps) {
  const { contentWidth } = useLayout();
  const cols = contentWidth >= 760 ? 3 : 2;

  const rows: ButtonCardProps[][] = [];
  for (let i = 0; i < buttons.length; i += cols) {
    rows.push(buttons.slice(i, i + cols));
  }

  const hero =
    heroCard ||
    (heroImage ? (
      <View style={styles.heroImageCard}>
        <Image source={heroImage} style={styles.heroImage} resizeMode="cover" />
        {heroCaption ? <Text style={styles.heroCaption}>{heroCaption}</Text> : null}
      </View>
    ) : null);

  return (
    <PageTemplate title={title} subtitle={subtitle} kicker={kicker} onBack={onBack} hero={hero} footer={footer}>
      <View style={styles.grid}>
        {rows.map((row, rowI) => (
          <View key={rowI} style={styles.row}>
            {row.map((btn, colI) => (
              <ButtonCard key={`${rowI}-${colI}`} {...btn} />
            ))}
            {row.length < cols
              ? Array.from({ length: cols - row.length }).map((_, i) => (
                  <View key={`empty-${i}`} style={styles.empty} />
                ))
              : null}
          </View>
        ))}
      </View>
    </PageTemplate>
  );
}

const styles = StyleSheet.create({
  grid: { gap: theme.spacing.md },
  row: { flexDirection: "row", gap: theme.spacing.md },
  empty: { flex: 1 },
  heroImageCard: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.borderRadius["2xl"],
    borderWidth: 1,
    borderColor: theme.colors.hairline,
    overflow: "hidden",
    ...theme.shadows.md,
  },
  heroImage: {
    width: "100%",
    height: 160,
  },
  heroCaption: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    textAlign: "right",
    color: theme.colors.textSecondary,
    fontSize: 13,
    lineHeight: 20,
    fontWeight: "600",
  },
});
