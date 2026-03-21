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
import { ScrollWrapper } from "./ScrollWrapper";

interface GridScreenProps {
  title: string;
  onBack?: () => void;
  heroCard?: React.ReactNode;
  buttons: ButtonCardProps[];
  footer?: React.ReactNode;
}

export function GridScreen({
  title,
  onBack,
  heroCard,
  buttons,
  footer,
}: GridScreenProps) {
  const rows: ButtonCardProps[][] = [];
  for (let i = 0; i < buttons.length; i += 2) {
    rows.push(buttons.slice(i, i + 2));
  }

  const inner = (
    <>
      <Text style={styles.title}>{title}</Text>
      {heroCard && <View style={styles.heroSlot}>{heroCard}</View>}
      <View style={styles.grid}>
        {rows.map((row, rowI) => (
          <View key={rowI} style={styles.row}>
            {row.map((btn, colI) => (
              <ButtonCard key={colI} {...btn} />
            ))}
            {row.length === 1 && <View style={styles.emptyCell} />}
          </View>
        ))}
      </View>
      {footer && <View style={styles.footer}>{footer}</View>}
      <View style={{ height: 40 }} />
    </>
  );

  return (
    <View style={styles.container}>
      {onBack && (
        <TouchableOpacity
          onPress={onBack}
          style={styles.backButton}
          hitSlop={{ top: 12, bottom: 12, left: 12, right: 12 }}
        >
          <View style={{flexDirection:"row-reverse",alignItems:"center",backgroundColor:"#ffffff",paddingHorizontal:16,paddingVertical:10,borderRadius:24,shadowColor:"#E8889A",shadowOffset:{width:0,height:4},shadowOpacity:0.12,shadowRadius:12,elevation:4,alignSelf:"flex-start"}}><Text style={{fontSize:18,color:"#E8889A",marginLeft:8}}>❯</Text><Text style={{fontSize:15,fontWeight:"700",color:"#4B5563"}}>رجوع</Text></View>
        </TouchableOpacity>
      )}

      <ScrollWrapper
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {inner}
      </ScrollWrapper>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    minHeight: 0,
    backgroundColor: theme.colors.background,
    paddingTop: theme.spacing["3xl"],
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
  },
  scrollContent: {
    paddingHorizontal: theme.spacing.xl,
    paddingBottom: theme.spacing.xl,
    ...(Platform.OS === "web" ? { maxWidth: 640, alignSelf: "center", width: "100%" as any } : {}),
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
