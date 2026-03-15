import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { StackNavigationProp } from "@react-navigation/stack";
import { RootStackParamList } from "../../navigation/RootNavigator";
import { GridScreen } from "../../components/GridScreen";
import { theme } from "../../constants/theme";
import { useAuth } from "../../hooks/useAuth";
import { useProfile } from "../../hooks/useProfile";
import { ActivityIndicator } from "react-native";

type DashboardNavigationProp = StackNavigationProp<RootStackParamList, "Dashboard">;
interface Props { navigation: DashboardNavigationProp; }

// Fruit comparisons per trimester (simplified)
const BABY_SIZE: Record<number, { fruit: string; weight: string; length: string }> = {
  4: { fruit: "🫐 حبة توت", weight: "< 1 غ", length: "0.4 سم" },
  8: { fruit: "🫑 فاصولياء", weight: "1 غ", length: "1.6 سم" },
  12: { fruit: "🍋 ليمونة", weight: "14 غ", length: "5.4 سم" },
  16: { fruit: "🥑 أفوكادو", weight: "100 غ", length: "11.6 سم" },
  20: { fruit: "🍌 موزة", weight: "300 غ", length: "16.4 سم" },
  24: { fruit: "🌽 ذرة", weight: "600 غ", length: "30 سم" },
  28: { fruit: "🍆 باذنجان", weight: "1 كغ", length: "38 سم" },
  32: { fruit: "🥦 بروكلي", weight: "1.7 كغ", length: "42 سم" },
  36: { fruit: "🥬 خس رومان", weight: "2.6 كغ", length: "47 سم" },
  40: { fruit: "🍉 بطيخ", weight: "3.4 كغ", length: "51 سم" },
};

function getBabySize(week: number) {
  const keys = Object.keys(BABY_SIZE).map(Number).sort((a, b) => a - b);
  let closest = keys[0];
  for (const k of keys) {
    if (week >= k) closest = k;
  }
  return BABY_SIZE[closest];
}

export default function DashboardScreen({ navigation }: Props) {
  const { user } = useAuth();
  const { profile, loading } = useProfile(user);
  
  const week = profile?.current_week ?? 1;
  const name = profile?.name ?? "بكِ";
  const babySize = getBabySize(week);

  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: theme.colors.background }}>
        <ActivityIndicator size="large" color={theme.colors.primary} />
      </View>
    );
  }

  const heroCard = (
    <View style={styles.heroCard}>
      <View style={styles.heroTop}>
        <View style={styles.progressRing}>
          <Text style={styles.progressWeek}>{week}</Text>
          <Text style={styles.progressOver}>/40</Text>
        </View>
        <View style={styles.heroRight}>
          <Text style={styles.heroGreeting}>
            مرحبًا {name} 🌸
          </Text>
          <Text style={styles.heroWeekLabel}>الأسبوع {week} من الحمل</Text>
          <Text style={styles.heroTrimester}>
            {week <= 13 ? "الثلث الأول" : week <= 26 ? "الثلث الثاني" : "الثلث الثالث"}
          </Text>
        </View>
      </View>
      <View style={styles.heroDivider} />
      <View style={styles.heroBottom}>
        <Text style={styles.babyFruit}>{babySize.fruit}</Text>
        <View style={styles.babyInfo}>
          <Text style={styles.babyLabel}>طفلك بحجم</Text>
          <Text style={styles.babyText}>{babySize.length} — {babySize.weight}</Text>
        </View>
      </View>
    </View>
  );

  const buttons = [
    { icon: "🫀", label: "متابعة الحمل", subtitle: `الأسبوع ${week}`, color: theme.colors.rose, onPress: () => navigation.navigate("Tracking") },
    { icon: "📚", label: "المكتبة", subtitle: "مقالات موثوقة", color: theme.colors.sage, onPress: () => navigation.navigate("Library") },
    { icon: "📅", label: "المواعيد", subtitle: "التقويم والتذكيرات", color: theme.colors.lavender, onPress: () => navigation.navigate("Appointments") },
    { icon: "🍼", label: "التحضير للولادة", subtitle: `${Math.max(0, 280 - week * 7)} يومًا متبقيًا`, color: theme.colors.peach, onPress: () => navigation.navigate("BirthPrep") },
    { icon: "📋", label: "السجل الطبي", subtitle: "القياسات والفحوصات", color: theme.colors.skyBlue, onPress: () => navigation.navigate("MedicalRecord") },
    { icon: "🌸", label: "الرفاهية", subtitle: "أسماء وقصص وعناية", color: theme.colors.lilac, onPress: () => navigation.navigate("Wellness") },
    { icon: "👶", label: "رعاية الطفل", subtitle: "الرضاعة وما بعد الولادة", color: theme.colors.mint, onPress: () => navigation.navigate("BabyCare") },
    { icon: "📖", label: "تجربتي", subtitle: "يومياتي ورسائل لطفلي", color: theme.colors.creamGold, onPress: () => navigation.navigate("Journal") },
  ];

  return (
    <GridScreen
      title={`الأسبوع ${week} · نَبضة`}
      heroCard={heroCard}
      buttons={buttons}
    />
  );
}

const styles = StyleSheet.create({
  heroCard: {
    backgroundColor: theme.colors.white,
    borderRadius: 20,
    borderWidth: 0.5,
    borderColor: theme.colors.cardBorder,
    padding: theme.spacing.lg,
    shadowColor: "#E8889A",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.12,
    shadowRadius: 16,
    elevation: 4,
  },
  heroTop: {
    flexDirection: "row",
    alignItems: "center",
    gap: theme.spacing.md,
  },
  progressRing: {
    width: 72,
    height: 72,
    borderRadius: 36,
    borderWidth: 4,
    borderColor: theme.colors.primary,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: theme.colors.primaryLight,
  },
  progressWeek: {
    fontSize: 22,
    fontWeight: theme.fontWeight.bold,
    color: theme.colors.primaryDark,
    lineHeight: 26,
  },
  progressOver: {
    fontSize: 11,
    color: theme.colors.textSecondary,
    lineHeight: 14,
    textAlign: "center",
  },
  heroRight: { flex: 1, alignItems: "flex-end" },
  heroGreeting: {
    fontSize: theme.fontSize.xl,
    fontWeight: theme.fontWeight.bold,
    color: theme.colors.textPrimary,
    marginBottom: 4,
  },
  heroWeekLabel: {
    fontSize: theme.fontSize.base,
    color: theme.colors.primary,
    fontWeight: theme.fontWeight.semiBold,
  },
  heroTrimester: {
    fontSize: theme.fontSize.sm,
    color: theme.colors.textSecondary,
    marginTop: 2,
  },
  heroDivider: {
    height: 1,
    backgroundColor: theme.colors.gray200,
    marginVertical: theme.spacing.md,
  },
  heroBottom: {
    flexDirection: "row",
    alignItems: "center",
    gap: theme.spacing.md,
    justifyContent: "flex-end",
  },
  babyFruit: { fontSize: 36 },
  babyInfo: { alignItems: "flex-end" },
  babyLabel: { fontSize: theme.fontSize.xs, color: theme.colors.textSecondary },
  babyText: {
    fontSize: theme.fontSize.base,
    fontWeight: theme.fontWeight.semiBold,
    color: theme.colors.textPrimary,
  },
});
